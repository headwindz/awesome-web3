// Tailwind recipes shared by the lesson reader, experiments, and SVG canvas.
// Semantic marker classes remain available for diagram state and browser inspection.
const action =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring'
const recipe: Record<string, string> = {
  'learn-experience': `min-h-[calc(100dvh-56px)] bg-background text-foreground text-[15px] leading-relaxed selection:bg-accent selection:text-primary [&_button]:cursor-pointer [&_button:disabled]:cursor-default [&_button:disabled]:opacity-45 [&_a]:underline-offset-4 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-3 [&_button:focus-visible]:outline-ring [&_summary:focus-visible]:outline-2 [&_summary:focus-visible]:outline-ring`,
  primary: `${action} border-transparent bg-primary text-primary-foreground hover:bg-primary/90`,
  secondary: `${action} border-border bg-card text-foreground hover:bg-muted`,
  'course-shell':
    'mx-auto grid max-w-[1280px] grid-cols-[210px_minmax(0,1fr)] gap-8 px-7 py-8 max-[1000px]:grid-cols-[180px_minmax(0,1fr)] max-[1000px]:gap-5 max-[780px]:block max-[780px]:px-3.5 max-[780px]:pt-3 max-[780px]:pb-28',
  'course-aside':
    'sticky top-24 max-h-[calc(100dvh-120px)] self-start overflow-y-auto border-r border-border pr-6 max-[780px]:hidden [&_h2]:mt-7 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_nav]:mt-6 [&_nav]:grid [&_nav]:gap-1',
  'back-course': 'text-sm text-muted-foreground hover:text-primary',
  'aside-intro': 'mt-3 text-sm leading-7 text-muted-foreground',
  'section-link':
    'flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm leading-6 hover:bg-muted aria-[current=step]:bg-accent aria-[current=step]:font-medium aria-[current=step]:text-primary',
  'section-num': 'text-xs tabular-nums text-muted-foreground',
  'section-seen': 'ml-auto shrink-0 text-success-foreground',
  'reading-progress':
    'mt-7 border-t border-border pt-5 text-xs leading-6 text-muted-foreground [&_progress]:mb-3 [&_progress]:h-1 [&_progress]:w-full [&_progress]:accent-primary [&_p]:mt-2',
  'aside-foot': 'mt-7 text-xs leading-6 text-muted-foreground',
  'course-main': 'min-w-0',
  'mobile-sections': 'mb-5 hidden gap-2 max-[780px]:grid',
  'visually-hidden': 'sr-only',
  'overview-mobile': 'justify-self-start text-xs text-primary hover:underline',
  'section-heading':
    'mb-6 [&_h1]:text-4xl [&_h1]:font-semibold [&_h1]:leading-tight [&_h1]:tracking-tight [&_h1]:outline-none [&_p]:mt-3 [&_p]:max-w-[72ch] [&_p]:text-base [&_p]:leading-7 [&_p]:text-muted-foreground max-[780px]:mb-4 max-[780px]:[&_h1]:text-[26px] max-[780px]:[&_p]:text-sm',
  'prose-heading':
    'mt-8 mb-3 text-xl font-semibold leading-snug tracking-tight',
  'lesson-paragraph':
    'my-3 max-w-[72ch] text-[15px] leading-8 text-muted-foreground',
  'source-note':
    'mt-5 text-xs leading-6 text-muted-foreground [&_a]:text-primary [&_a]:underline',
  takeaway:
    'my-7 rounded-xl bg-accent p-5 text-sm leading-7 [&_strong]:text-primary',
  'lesson-list':
    'my-4 max-w-[72ch] list-disc space-y-3 pl-5 text-sm leading-7 text-muted-foreground [&_a]:text-primary [&_a]:underline',
  'table-scroll': 'my-5 overflow-x-auto',
  'term-table':
    'w-full min-w-[450px] border-collapse text-left text-sm leading-7 [&_th]:border-b [&_th]:border-border [&_th]:p-3 [&_td]:border-b [&_td]:border-border [&_td]:p-3 [&_td]:text-muted-foreground',
  'lesson-details':
    'my-5 rounded-lg border border-border p-4 text-sm [&_summary]:cursor-pointer [&_summary]:text-primary',
  explorer:
    'my-7 rounded-2xl border border-border bg-card p-5 max-[780px]:my-4 max-[780px]:border-0 max-[780px]:bg-transparent max-[780px]:p-0',
  'explorer-body': 'min-w-0',
  choices: 'mb-5 flex flex-wrap gap-2',
  choice:
    'min-h-11 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:border-primary aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-primary',
  explanation:
    'mt-5 border-t border-border pt-4 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground',
  'field-row': 'mb-5 flex items-end gap-3',
  field:
    'grid min-w-0 flex-1 gap-1.5 text-xs leading-5 text-muted-foreground',
  'flow-demo': `my-4 min-w-0 max-[780px]:flex max-[780px]:flex-col`,
  'flow-top':
    'mb-4 flex items-start justify-between gap-4 text-sm [&>strong]:font-medium [&>span]:shrink-0 [&>span]:text-xs [&>span]:text-muted-foreground max-[780px]:[&>strong]:sr-only',
  'scene-workspace':
    'grid min-w-0 max-[780px]:contents max-[780px]:[&>.scene-visual]:order-1 max-[780px]:[&>.scene-guide]:contents',
  'scene-visual': 'min-w-0',
  'scene-guide':
    'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 pt-5 max-[1000px]:grid-cols-1',
  'scene-active-caption':
    'col-span-full mb-4 flex flex-wrap gap-x-3 gap-y-2 border-b border-border pb-4 text-xs text-muted-foreground [&>strong]:font-medium [&>strong]:text-primary [&>p]:basis-full max-[780px]:hidden',
  'flow-narration':
    'pt-2 [&_h4]:mb-2 [&_h4]:text-2xl [&_h4]:font-semibold [&_h4]:tracking-tight [&_p]:max-w-[67ch] [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground max-[780px]:order-3 max-[780px]:pt-4 max-[780px]:[&_h4]:text-xl',
  'flow-controls':
    'flex items-center gap-2 max-[1000px]:mt-3 max-[1000px]:justify-between max-[780px]:fixed max-[780px]:inset-x-0 max-[780px]:bottom-0 max-[780px]:z-40 max-[780px]:m-0 max-[780px]:grid max-[780px]:grid-cols-[90px_minmax(0,1fr)] max-[780px]:border-t max-[780px]:border-border max-[780px]:bg-card max-[780px]:px-3.5 max-[780px]:pt-2.5 max-[780px]:pb-[max(10px,env(safe-area-inset-bottom))] [&>.primary]:whitespace-nowrap max-[780px]:[&>.primary]:w-full',
  'scene-storyboard':
    'mt-3 flex min-w-0 max-w-full items-stretch overflow-x-auto overscroll-x-contain border-b border-border p-0 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] max-[780px]:order-2 [&_button]:inline-flex [&_button]:min-h-11 [&_button]:shrink-0 [&_button]:items-center [&_button]:justify-center [&_button]:gap-2 [&_button]:border-b-2 [&_button]:border-transparent [&_button]:px-3.5 [&_button]:py-1.5 [&_button]:text-xs [&_button]:whitespace-nowrap [&_button]:text-muted-foreground [&_button:hover]:bg-muted [&_button[aria-current=step]]:border-primary [&_button[aria-current=step]]:bg-accent [&_button[aria-current=step]]:text-primary [&_b]:font-medium',
  'flow-note':
    'max-[780px]:order-4 mt-4 text-xs leading-6 text-muted-foreground',
  'model-context': 'mt-4 text-xs leading-6 text-muted-foreground',
  'tx-error':
    'mt-4 rounded-xl bg-danger p-4 text-sm leading-7 text-danger-foreground',
  'payment-details':
    'mt-6 border-t border-border pt-5 text-sm [&_summary]:cursor-pointer [&_summary]:text-primary',
  calculation:
    'mt-5 grid grid-cols-2 gap-4 text-sm [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:mt-1 [&_dd]:leading-6 [&_dd]:tabular-nums',
  'control-facts':
    'mt-5 grid gap-4 text-sm [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:mt-1 [&_dd]:leading-7',
  'permission-prompt':
    'mt-5 grid grid-cols-2 gap-5 border-t border-border pt-5 max-[600px]:grid-cols-1 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground',
  'request-sheet':
    '[&_dl]:my-4 [&_dl]:grid [&_dl]:gap-3 [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:mt-1 [&_dd]:text-sm [&_dd]:leading-6',
  'permission-state':
    'my-5 border-t border-border pt-4 text-sm leading-7 text-muted-foreground',
  'scenario-result':
    'mt-5 border-t border-border pt-5 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground [&_dl]:mt-4 [&_dl]:grid [&_dl]:gap-2 [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:text-sm',
  'secret-flow':
    'my-5 grid grid-cols-[1fr_20px_1fr_20px_1fr] items-center text-center max-[600px]:grid-cols-1',
  'secret-part':
    'min-w-0 rounded-xl bg-muted px-3 py-5 text-sm [&_p]:mt-2 [&_p]:text-xs [&_p]:leading-6 [&_p]:text-muted-foreground',
  secret: 'bg-warning',
  public: 'bg-success',
  'network-title':
    'flex flex-wrap justify-between gap-3 border-b border-border py-4 text-sm',
  'network-record':
    'flex items-center justify-between gap-4 border-b border-border py-4 text-sm [&_p]:text-muted-foreground [&_strong]:shrink-0 [&_strong]:text-lg',
  'network-view':
    '[&>p]:my-4 [&>p]:text-xs [&>p]:leading-6 [&>p]:text-muted-foreground',
  'quiz-item':
    'border-b border-border py-6 [&_fieldset]:min-w-0 [&_legend]:mb-4 [&_legend]:text-base [&_legend]:font-medium [&_legend]:leading-7',
  answer:
    'mb-2 flex cursor-pointer items-start gap-3 rounded-lg border border-border px-3 py-3 text-sm leading-6 hover:bg-muted has-[:checked]:border-primary has-[:checked]:bg-primary/8 [&_input]:mt-1 [&_input]:shrink-0 [&_input]:accent-primary',
  'quiz-feedback':
    'mt-3 rounded-lg bg-feedback-warning/10 p-4 text-sm leading-7 text-feedback-warning-foreground',
  correct: 'bg-feedback-success/10 text-feedback-success-foreground',
  'quiz-results':
    'my-6 flex flex-wrap items-center justify-between gap-4 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground',
  'course-pagination':
    'mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground',
  'compact-diagram': `motion-reduce:[&_*]:animate-none overflow-hidden rounded-xl border border-border bg-background text-foreground`,
  'compact-hud':
    'flex min-h-[58px] px-4 pt-3 [&>div]:min-w-0 [&>div]:flex-1 [&>div]:border-l [&>div]:border-border [&>div]:px-3 [&>div:first-child]:border-0 [&>div:first-child]:pl-0 [&_span]:block [&_span]:text-[11px] [&_span]:leading-5 [&_span]:text-muted-foreground [&_strong]:block [&_strong]:text-xs [&_strong]:font-medium [&_strong]:leading-6 [&_strong]:tabular-nums',
  'hud-stage': 'max-[780px]:hidden',
  'hud-change':
    'grid [&>span]:col-start-1 [&>span]:row-start-1 [&>span]:text-inherit [&>span]:font-[inherit]',
  'canvas-viewport':
    'relative w-full aspect-[600/370] max-h-[430px] overflow-hidden focus-visible:outline-2 focus-visible:outline-ring',
  'compact-svg':
    'block h-full w-full font-sans [&_rect]:[vector-effect:non-scaling-stroke] [&_circle]:[vector-effect:non-scaling-stroke] [&_path]:[vector-effect:non-scaling-stroke] [&_text]:fill-foreground',
  'diagram-zone':
    'fill-muted-foreground! text-[12px] font-medium tracking-[0.55px] max-[480px]:text-[14px]',
  'diagram-label': 'text-[16px] font-medium max-[480px]:text-[17px]',
  'diagram-heading': 'text-[18px] font-medium tracking-[-0.15px]',
  'diagram-small':
    'fill-muted-foreground! text-[13px] font-normal max-[480px]:text-[15px]',
  'diagram-balance':
    'text-[23px] font-medium tracking-[-0.25px] tabular-nums max-[480px]:text-[25px]',
  'diagram-value':
    'text-[21px] font-medium tracking-[-0.15px] tabular-nums max-[480px]:text-[23px]',
  'signer-title': 'text-[16px] font-medium max-[480px]:text-[17px]',
  'diagram-divider': 'fill-none stroke-border [stroke-width:1]',
  'diagram-icon':
    'fill-none text-muted-foreground stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]',
  'private-boundary':
    'fill-none stroke-border [stroke-width:1] [stroke-dasharray:4_6]',
  'diagram-wallet':
    '[&>rect]:fill-card [&>rect]:stroke-primary [&>rect]:[stroke-width:1.4]',
  'diagram-ledger':
    '[&>rect]:fill-card [&>rect]:stroke-border [&>rect]:[stroke-width:1.4]',
  'permission-paper':
    '[&>path:first-child]:fill-card [&>path:first-child]:stroke-border [&>path:first-child]:[stroke-width:1.4]',
  'diagram-signer':
    '[&>rect]:fill-accent [&>rect]:stroke-primary [&>rect]:[stroke-width:1.1] [&_.diagram-icon]:text-primary',
  'diagram-route':
    'fill-none stroke-border [stroke-width:1.5] [stroke-dasharray:5_5]',
  'route-active':
    'stroke-primary! [stroke-width:2]! [stroke-dasharray:none]!',
  'network-check':
    '[&>circle:first-child]:fill-card [&>circle:first-child]:stroke-border [&>circle:first-child]:[stroke-width:1.5]',
  'network-verifying':
    '[&>circle:first-child]:stroke-primary! [&_.peer-dot]:animate-[networkCheck_1.8s_ease-in-out_infinite] [&_.peer-dot:nth-of-type(3)]:[animation-delay:0.4s] [&_.peer-dot:nth-of-type(4)]:[animation-delay:0.8s]',
  'peer-dot':
    'fill-accent stroke-primary [stroke-width:1]',
  'peer-link': 'fill-none stroke-border [stroke-width:1]',
  'diagram-packet':
    '[&_rect]:fill-accent [&_rect]:stroke-primary [&_rect]:[stroke-width:1.2] [&_path]:fill-none [&_path]:stroke-primary [&_path]:[stroke-width:1]',
  'record-packet':
    '[&_rect]:fill-diagram-green-tint! [&_rect]:stroke-diagram-green! [&_path]:stroke-diagram-green!',
  'diagram-signature':
    '[&>circle]:fill-diagram-green-tint [&>circle]:stroke-diagram-green [&>circle]:[stroke-width:1.2] [&_.diagram-icon]:text-diagram-green',
  'signature-arriving':
    'animate-[signArrives_1.3s_ease-out] [&_.diagram-icon_path]:[stroke-dasharray:30] [&_.diagram-icon_path]:animate-[signStroke_1.3s_ease-out_both]',
  'prior-value':
    'animate-[priorRecord_1.4s_linear_forwards] motion-reduce:opacity-0!',
  'committed-value':
    'animate-[recordCommitted_1.4s_linear_both] fill-diagram-green! motion-reduce:opacity-100!',
  'commit-wash':
    'pointer-events-none fill-diagram-green-tint opacity-0 animate-[commitHighlight_2.5s_ease-out_both]',
  'read-arrival':
    'pointer-events-none fill-diagram-green-tint opacity-0 animate-[commitHighlight_2.5s_ease-out_both]',
  'diagram-finality':
    '[&>rect]:fill-diagram-green-tint [&>rect]:stroke-diagram-green [&>rect]:[stroke-width:1] [&_text]:fill-diagram-green!',
  'diagram-green': 'fill-diagram-green!',
  'diagram-amber': 'fill-diagram-amber!',
  'stale-view': 'fill-diagram-amber!',
  'component-missing': 'opacity-25',
  'lost-mark': '[&_.diagram-icon]:text-danger-foreground',
  'component-exposed': '[&>rect]:stroke-danger-foreground!',
  'backup-chip':
    '[&>rect]:fill-card [&>rect]:stroke-border [&>rect]:[stroke-width:1]',
  'backup-missing':
    '[&>rect]:fill-danger! [&>rect]:stroke-danger-foreground! [&_text]:fill-danger-foreground!',
  'exposed-tag':
    '[&>rect]:fill-danger [&>rect]:stroke-danger-foreground [&_text]:fill-danger-foreground!',
  'control-area':
    'fill-card stroke-primary [stroke-width:1.4]',
  'service-area':
    'fill-warning! stroke-diagram-amber!',
  'compact-toolbar':
    'flex flex-wrap items-center justify-between gap-2 px-3 pb-3 pt-1 [&>div]:ml-auto [&>span]:flex [&>span]:items-center [&>span]:gap-1 [&>span]:text-[11px] [&>span]:text-muted-foreground [&_i]:inline-block [&_i]:size-1.5 [&_i]:rounded-full [&_i]:bg-primary [&_i:nth-of-type(2)]:bg-diagram-green [&>div]:flex [&>div]:gap-1 [&_button]:grid [&_button]:size-9 [&_button]:place-items-center [&_button]:rounded-lg [&_button]:border [&_button]:border-border [&_button]:bg-card [&_button]:text-foreground [&_button:hover]:bg-accent',
  'auto-label': 'text-[10px] font-semibold',
  'diagram-zoomed':
    '[&_.canvas-viewport]:h-[430px] [&_.canvas-viewport]:aspect-auto [&_.canvas-viewport]:overflow-auto [&_.compact-svg]:min-h-[490px] [&_.compact-svg]:min-w-[800px]',
  'motion-paused': '[&_*]:[animation-play-state:paused]!',
  'concept-workbench':
    'data-[focus=wallet]:[&_.actor-wallet>rect]:[stroke-width:2.5] data-[focus=signer]:[&_.actor-signer>rect]:[stroke-width:2.5] data-[focus=ledger]:[&_.actor-ledger>rect]:stroke-primary data-[focus=ledger]:[&_.actor-ledger>rect]:[stroke-width:2.5]',
}
export function learnClass(markers: string) {
  return Array.from(
    new Set(
      markers
        .split(/\s+/)
        .filter(Boolean)
        .flatMap((marker) =>
          recipe[marker] ? [marker, ...recipe[marker].split(/\s+/)] : [marker]
        )
    )
  ).join(' ')
}
