/**
 * Client half of the plan-enter-button decoration: a compact chip beside the
 * permission picker in the composer tool row. It enters plan mode by executing
 * the host `/plan` command — the same execution path the built-in plan chip
 * uses for `/plan off` — and hides itself while plan mode is effective so the
 * built-in exit chip remains the single control in that state. It stays
 * mounted in that state, style-only, to keep the built-in chip on this chip's
 * 4px seat gap beside the permission picker.
 */
window.__ModuleLoader__.load({
  id: 'dsh-plan-button',
  factory(require) {
    const React = require('react');
    const { createElement: h, useEffect, useRef, useState } = React;

    /** Locale namespace owned by this decoration. */
    const NS = 'planEnter';

    const zh = {
      label: '计划',
      'enter.aria': '进入计划模式',
      'enter.failed': '进入计划模式失败',
    };
    const en = {
      label: 'Plan',
      'enter.aria': 'Enter plan mode',
      'enter.failed': 'Could not enter plan mode',
    };

    /** Component-local styles rendered as React elements (unmount removes them); theme tokens only. */
    const STYLES = `
/* The host tool row (.tools) lays this seat out with a 12px flex gap (8px when
   the composer row container is <= 560px); negative margins pull the chip to a
   4px gap beside the permission picker in both modes. */
.pl-enter-wrap { display: inline-flex; align-items: center; gap: 6px; margin-left: -8px; }
@container (max-width: 560px) {
  .pl-enter-wrap { margin-left: -4px; }
}
.pl-enter-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  min-width: 34px;
  padding: 0 8px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
}
@media (hover: hover) {
  .pl-enter-chip:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.pl-enter-chip:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}
.pl-enter-chip:disabled {
  color: var(--dsw-alias-label-dimmed);
  cursor: default;
}
.pl-enter-glyph { display: inline-flex; flex: 0 0 auto; width: 14px; height: 14px; }
.pl-enter-error { color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
`;

    /**
     * Normalization for the built-in exit chip: while plan mode is effective
     * the enter chip hides and the host's blue chip takes its seat beside the
     * permission picker, so the same negative margin (.pl-enter-wrap above)
     * lands it on the same 4px gap — both states read as one control. Every
     * seat render site exposes a stable [data-slot] anchor (the renderer's
     * documented style seam); it is display:contents and takes no margin, so
     * the rule rides its only element child — the chip's root.
     */
    const EXIT_CHIP_STYLES = `
[data-slot="conversation.input.plan"] > * { margin-left: -8px; }
@container (max-width: 560px) {
  [data-slot="conversation.input.plan"] > * { margin-left: -4px; }
}
`;

    /** 14px plan glyph: a sheet with a line and a check, drawn with currentColor. */
    function PlanGlyph() {
      return h(
        'svg',
        {
          className: 'pl-enter-glyph',
          viewBox: '0 0 14 14',
          width: 14,
          height: 14,
          'aria-hidden': true,
        },
        h('rect', {
          x: 2.2,
          y: 1.4,
          width: 9.6,
          height: 11.2,
          rx: 1.8,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.2,
        }),
        h('path', {
          d: 'M4.6 4.6h4.8',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M4.6 8.6l1.8 1.8 3-3.4',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    /**
     * The enter-plan chip. Renders only while the host-computed `plan`
     * projection says plan mode is not effective; executing /plan flips the
     * projection and the built-in exit chip takes over.
     */
    function PlanEnterChip({ useProjection, useSession, enterPlanMode, t }) {
      const plan = useProjection('plan');
      const removed = useSession((session) => session.removed) ?? false;
      const [busy, setBusy] = useState(false);
      const [error, setError] = useState(null);
      const aliveRef = useRef(true);
      useEffect(() => {
        aliveRef.current = true;
        return () => {
          aliveRef.current = false;
        };
      }, []);

      if (plan === undefined) return null;
      const target = plan.pending ? !plan.active : plan.active;
      if (target) {
        // Plan mode is effective: the chip hides, but stay mounted with only
        // the normalization rule so the built-in exit chip keeps the same 4px
        // gap beside the permission picker (EXIT_CHIP_STYLES).
        return h('style', null, EXIT_CHIP_STYLES);
      }

      const enter = () => {
        setBusy(true);
        setError(null);
        void enterPlanMode().then(
          (failure) => {
            if (!aliveRef.current) return;
            setBusy(false);
            setError(failure);
          },
          (reason) => {
            if (!aliveRef.current) return;
            setBusy(false);
            setError(reason instanceof Error ? reason.message : String(reason));
          },
        );
      };

      return h(
        'span',
        { className: 'pl-enter-wrap' },
        h('style', null, STYLES),
        h(
          'button',
          {
            type: 'button',
            className: 'pl-enter-chip',
            'aria-label': t('enter.aria'),
            disabled: removed || busy,
            onClick: enter,
          },
          h(PlanGlyph),
          t('label'),
        ),
        error !== null
          ? h(
              'span',
              { className: 'pl-enter-error', role: 'status', title: error },
              t('enter.failed'),
            )
          : null,
      );
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.commands'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'plan-enter: dictionaries');
        ctx.effect(
          () =>
            ctx.slots.inject('conversation.input.left', () =>
              ctx.slots.register(
                {
                  name: 'conversation.input.left',
                  id: 'plan-enter',
                  order: -1,
                  locale: NS,
                  inject: (sessionId) => ({
                    // Failure strings stay English (error-surface policy: not localized).
                    enterPlanMode: async () => {
                      const result = await ctx.remote.commands.execute(sessionId, '/plan', []);
                      if (!result.ok) return `${result.error.message} (${result.error.code})`;
                      if (result.value === undefined) return 'unknown command: /plan';
                      return null;
                    },
                  }),
                },
                PlanEnterChip,
              ),
            ),
          'plan-enter: composer button',
        );
      },
    };
  },
});
