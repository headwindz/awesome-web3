// Tailwind recipes shared by the lesson reader, experiments, and SVG canvas.
// Semantic marker classes remain available for diagram state and browser inspection.
const palette =
  '[--learn-bg:#f3f5ee] [--learn-paper:#fff] [--learn-ink:#17201a] [--learn-muted:#5b6658] [--learn-line:#d5dbcf] [--learn-accent:#426b11] [--learn-tint:#e2ebd2] [--learn-soft:#e9ede3] [--learn-green:#24654c] [--learn-green-bg:#e9f5ef] [--learn-danger:#a63842] [--learn-danger-bg:#fcecef] [--learn-amber:#84511a] [--learn-amber-bg:#fff2dc] dark:[--learn-bg:#10120f] dark:[--learn-paper:#181b16] dark:[--learn-ink:#eef1e8] dark:[--learn-muted:#a0a896] dark:[--learn-line:#30362a] dark:[--learn-accent:#c4f566] dark:[--learn-tint:#2b3420] dark:[--learn-soft:#20251d] dark:[--learn-green:#93ddba] dark:[--learn-green-bg:#203c33] dark:[--learn-danger:#ffa4ae] dark:[--learn-danger-bg:#412631] dark:[--learn-amber:#f3c884] dark:[--learn-amber-bg:#3d3020]'
const diagramPalette =
  '[--diagram-ink:#17201a] [--diagram-muted:#5b6658] [--diagram-paper:#fff] [--diagram-ground:#f3f5ee] [--diagram-line:#d5dbcf] [--diagram-blue:#426b11] [--diagram-tint:#e2ebd2] [--diagram-green:#327354] [--diagram-green-tint:#e9f6ee] [--diagram-amber:#94652d] dark:[--diagram-ink:#eef1e8] dark:[--diagram-muted:#a0a896] dark:[--diagram-paper:#181b16] dark:[--diagram-ground:#10120f] dark:[--diagram-line:#30362a] dark:[--diagram-blue:#c4f566] dark:[--diagram-tint:#2b3420] dark:[--diagram-green:#a2dbb9] dark:[--diagram-green-tint:#294437] dark:[--diagram-amber:#e9c592]'
const action =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring'
const recipe: Record<string, string> = {
  'learn-experience': `${palette} min-h-[calc(100dvh-56px)] bg-[var(--learn-bg)] text-[var(--learn-ink)] text-[15px] leading-relaxed selection:bg-[var(--learn-tint)] selection:text-[var(--learn-accent)] [&_button]:cursor-pointer [&_button:disabled]:cursor-default [&_button:disabled]:opacity-45 [&_a]:underline-offset-4 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-3 [&_button:focus-visible]:outline-ring [&_summary:focus-visible]:outline-2 [&_summary:focus-visible]:outline-ring`,
  primary: `${action} border-transparent bg-primary text-primary-foreground hover:bg-primary/90`,
  secondary: `${action} border-border bg-card text-foreground hover:bg-muted`,
  'course-shell':
    'mx-auto grid max-w-[1280px] grid-cols-[210px_minmax(0,1fr)] gap-8 px-7 py-8 max-[1000px]:grid-cols-[180px_minmax(0,1fr)] max-[1000px]:gap-5 max-[780px]:block max-[780px]:px-3.5 max-[780px]:pt-3 max-[780px]:pb-28',
  'course-aside':
    'sticky top-24 max-h-[calc(100dvh-120px)] self-start overflow-y-auto border-r border-[var(--learn-line)] pr-6 max-[780px]:hidden [&_h2]:mt-7 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_nav]:mt-6 [&_nav]:grid [&_nav]:gap-1',
  'back-course': 'text-sm text-[var(--learn-muted)] hover:text-primary',
  'aside-intro': 'mt-3 text-sm leading-7 text-[var(--learn-muted)]',
  'section-link':
    'flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm leading-6 hover:bg-[var(--learn-soft)] aria-[current=step]:bg-[var(--learn-tint)] aria-[current=step]:font-medium aria-[current=step]:text-[var(--learn-accent)]',
  'section-num': 'text-xs tabular-nums text-[var(--learn-muted)]',
  'section-seen': 'ml-auto shrink-0 text-[var(--learn-green)]',
  'reading-progress':
    'mt-7 border-t border-[var(--learn-line)] pt-5 text-xs leading-6 text-[var(--learn-muted)] [&_progress]:mb-3 [&_progress]:h-1 [&_progress]:w-full [&_progress]:accent-primary [&_p]:mt-2',
  'aside-foot': 'mt-7 text-xs leading-6 text-[var(--learn-muted)]',
  'course-main': 'min-w-0',
  'mobile-sections': 'mb-5 hidden gap-2 max-[780px]:grid',
  'visually-hidden': 'sr-only',
  'overview-mobile': 'justify-self-start text-xs text-primary hover:underline',
  'section-heading':
    'mb-6 [&_h1]:text-4xl [&_h1]:font-semibold [&_h1]:leading-tight [&_h1]:tracking-tight [&_h1]:outline-none [&_p]:mt-3 [&_p]:max-w-[72ch] [&_p]:text-base [&_p]:leading-7 [&_p]:text-[var(--learn-muted)] max-[780px]:mb-4 max-[780px]:[&_h1]:text-[26px] max-[780px]:[&_p]:text-sm',
  'prose-heading':
    'mt-8 mb-3 text-xl font-semibold leading-snug tracking-tight',
  'lesson-paragraph':
    'my-3 max-w-[72ch] text-[15px] leading-8 text-[var(--learn-muted)]',
  'source-note':
    'mt-5 text-xs leading-6 text-[var(--learn-muted)] [&_a]:text-primary [&_a]:underline',
  takeaway:
    'my-7 rounded-xl bg-[var(--learn-tint)] p-5 text-sm leading-7 [&_strong]:text-[var(--learn-accent)]',
  'lesson-list':
    'my-4 max-w-[72ch] list-disc space-y-3 pl-5 text-sm leading-7 text-[var(--learn-muted)] [&_a]:text-primary [&_a]:underline',
  'table-scroll': 'my-5 overflow-x-auto',
  'term-table':
    'w-full min-w-[450px] border-collapse text-left text-sm leading-7 [&_th]:border-b [&_th]:border-[var(--learn-line)] [&_th]:p-3 [&_td]:border-b [&_td]:border-[var(--learn-line)] [&_td]:p-3 [&_td]:text-[var(--learn-muted)]',
  'lesson-details':
    'my-5 rounded-lg border border-[var(--learn-line)] p-4 text-sm [&_summary]:cursor-pointer [&_summary]:text-primary',
  explorer:
    'my-7 rounded-2xl border border-[var(--learn-line)] bg-[var(--learn-paper)] p-5 max-[780px]:my-4 max-[780px]:border-0 max-[780px]:bg-transparent max-[780px]:p-0',
  'explorer-body': 'min-w-0',
  choices: 'mb-5 flex flex-wrap gap-2',
  choice:
    'min-h-11 rounded-lg border border-[var(--learn-line)] bg-[var(--learn-paper)] px-3 py-2 text-xs text-[var(--learn-muted)] hover:border-primary aria-pressed:border-primary aria-pressed:bg-[var(--learn-tint)] aria-pressed:text-[var(--learn-accent)]',
  explanation:
    'mt-5 border-t border-[var(--learn-line)] pt-4 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:text-sm [&_p]:leading-7 [&_p]:text-[var(--learn-muted)]',
  'field-row': 'mb-5 flex items-end gap-3',
  field:
    'grid min-w-0 flex-1 gap-1.5 text-xs leading-5 text-[var(--learn-muted)]',
  'flow-demo': `${palette} my-4 min-w-0 max-[780px]:flex max-[780px]:flex-col`,
  'flow-top':
    'mb-4 flex items-start justify-between gap-4 text-sm [&>strong]:font-medium [&>span]:shrink-0 [&>span]:text-xs [&>span]:text-[var(--learn-muted)] max-[780px]:[&>strong]:sr-only',
  'scene-workspace':
    'grid min-w-0 max-[780px]:contents max-[780px]:[&>.scene-visual]:order-1 max-[780px]:[&>.scene-guide]:contents',
  'scene-visual': 'min-w-0',
  'scene-guide':
    'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 pt-5 max-[1000px]:grid-cols-1',
  'scene-active-caption':
    'col-span-full mb-4 flex flex-wrap gap-x-3 gap-y-2 border-b border-[var(--learn-line)] pb-4 text-xs text-[var(--learn-muted)] [&>strong]:font-medium [&>strong]:text-[var(--learn-accent)] [&>p]:basis-full max-[780px]:hidden',
  'flow-narration':
    'pt-2 [&_h4]:mb-2 [&_h4]:text-2xl [&_h4]:font-semibold [&_h4]:tracking-tight [&_p]:max-w-[67ch] [&_p]:text-sm [&_p]:leading-7 [&_p]:text-[var(--learn-muted)] max-[780px]:order-3 max-[780px]:pt-4 max-[780px]:[&_h4]:text-xl',
  'flow-controls':
    'flex items-center gap-2 max-[1000px]:mt-3 max-[1000px]:justify-between max-[780px]:fixed max-[780px]:inset-x-0 max-[780px]:bottom-0 max-[780px]:z-40 max-[780px]:m-0 max-[780px]:grid max-[780px]:grid-cols-[90px_minmax(0,1fr)] max-[780px]:border-t max-[780px]:border-[var(--learn-line)] max-[780px]:bg-[var(--learn-paper)] max-[780px]:px-3.5 max-[780px]:pt-2.5 max-[780px]:pb-[max(10px,env(safe-area-inset-bottom))] [&>.primary]:whitespace-nowrap max-[780px]:[&>.primary]:w-full',
  'scene-storyboard':
    'mt-3 flex min-w-0 max-w-full items-stretch overflow-x-auto overscroll-x-contain border-b border-[var(--learn-line)] p-0 [scrollbar-width:thin] [scrollbar-color:var(--learn-line)_transparent] max-[780px]:order-2 [&_button]:inline-flex [&_button]:min-h-11 [&_button]:shrink-0 [&_button]:items-center [&_button]:justify-center [&_button]:gap-2 [&_button]:border-b-2 [&_button]:border-transparent [&_button]:px-3.5 [&_button]:py-1.5 [&_button]:text-xs [&_button]:whitespace-nowrap [&_button]:text-[var(--learn-muted)] [&_button:hover]:bg-[var(--learn-soft)] [&_button[aria-current=step]]:border-[var(--learn-accent)] [&_button[aria-current=step]]:bg-[var(--learn-tint)] [&_button[aria-current=step]]:text-[var(--learn-accent)] [&_b]:font-medium',
  'flow-note':
    'max-[780px]:order-4 mt-4 text-xs leading-6 text-[var(--learn-muted)]',
  'model-context': 'mt-4 text-xs leading-6 text-[var(--learn-muted)]',
  'tx-error':
    'mt-4 rounded-xl bg-[var(--learn-danger-bg)] p-4 text-sm leading-7 text-[var(--learn-danger)]',
  'payment-details':
    'mt-6 border-t border-[var(--learn-line)] pt-5 text-sm [&_summary]:cursor-pointer [&_summary]:text-primary',
  calculation:
    'mt-5 grid grid-cols-2 gap-4 text-sm [&_dt]:text-xs [&_dt]:text-[var(--learn-muted)] [&_dd]:mt-1 [&_dd]:leading-6 [&_dd]:tabular-nums',
  'control-facts':
    'mt-5 grid gap-4 text-sm [&_dt]:text-xs [&_dt]:text-[var(--learn-muted)] [&_dd]:mt-1 [&_dd]:leading-7',
  'permission-prompt':
    'mt-5 grid grid-cols-2 gap-5 border-t border-[var(--learn-line)] pt-5 max-[600px]:grid-cols-1 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:text-sm [&_p]:leading-7 [&_p]:text-[var(--learn-muted)]',
  'request-sheet':
    '[&_dl]:my-4 [&_dl]:grid [&_dl]:gap-3 [&_dt]:text-xs [&_dt]:text-[var(--learn-muted)] [&_dd]:mt-1 [&_dd]:text-sm [&_dd]:leading-6',
  'permission-state':
    'my-5 border-t border-[var(--learn-line)] pt-4 text-sm leading-7 text-[var(--learn-muted)]',
  'scenario-result':
    'mt-5 border-t border-[var(--learn-line)] pt-5 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-[var(--learn-muted)] [&_dl]:mt-4 [&_dl]:grid [&_dl]:gap-2 [&_dt]:text-xs [&_dt]:text-[var(--learn-muted)] [&_dd]:text-sm',
  'secret-flow':
    'my-5 grid grid-cols-[1fr_20px_1fr_20px_1fr] items-center text-center max-[600px]:grid-cols-1',
  'secret-part':
    'min-w-0 rounded-xl bg-[var(--learn-soft)] px-3 py-5 text-sm [&_p]:mt-2 [&_p]:text-xs [&_p]:leading-6 [&_p]:text-[var(--learn-muted)]',
  secret: 'bg-[var(--learn-amber-bg)]',
  public: 'bg-[var(--learn-green-bg)]',
  'network-title':
    'flex flex-wrap justify-between gap-3 border-b border-[var(--learn-line)] py-4 text-sm',
  'network-record':
    'flex items-center justify-between gap-4 border-b border-[var(--learn-line)] py-4 text-sm [&_p]:text-[var(--learn-muted)] [&_strong]:shrink-0 [&_strong]:text-lg',
  'network-view':
    '[&>p]:my-4 [&>p]:text-xs [&>p]:leading-6 [&>p]:text-[var(--learn-muted)]',
  'quiz-item':
    'border-b border-border py-6 [&_fieldset]:min-w-0 [&_legend]:mb-4 [&_legend]:text-base [&_legend]:font-medium [&_legend]:leading-7',
  answer:
    'mb-2 flex cursor-pointer items-start gap-3 rounded-lg border border-border px-3 py-3 text-sm leading-6 hover:bg-muted has-[:checked]:border-primary has-[:checked]:bg-primary/8 [&_input]:mt-1 [&_input]:shrink-0 [&_input]:accent-primary',
  'quiz-feedback':
    'mt-3 rounded-lg bg-amber-500/10 p-4 text-sm leading-7 text-amber-900 dark:text-amber-200',
  correct: 'bg-emerald-600/10 text-emerald-800 dark:text-emerald-200',
  'quiz-results':
    'my-6 flex flex-wrap items-center justify-between gap-4 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground',
  'completion-box':
    'my-7 border-t border-border pt-5 [&_p]:mt-3 [&_p]:text-xs [&_p]:leading-6 [&_p]:text-muted-foreground',
  'course-pagination':
    'mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--learn-line)] pt-6 text-xs text-[var(--learn-muted)]',
  'compact-diagram': `${diagramPalette} motion-reduce:[&_*]:animate-none overflow-hidden rounded-xl border border-[var(--diagram-line)] bg-[var(--diagram-ground)] text-[var(--diagram-ink)]`,
  'compact-hud':
    'flex min-h-[58px] px-4 pt-3 [&>div]:min-w-0 [&>div]:flex-1 [&>div]:border-l [&>div]:border-[var(--diagram-line)] [&>div]:px-3 [&>div:first-child]:border-0 [&>div:first-child]:pl-0 [&_span]:block [&_span]:text-[11px] [&_span]:leading-5 [&_span]:text-[var(--diagram-muted)] [&_strong]:block [&_strong]:text-xs [&_strong]:font-medium [&_strong]:leading-6 [&_strong]:tabular-nums',
  'hud-stage': 'max-[780px]:hidden',
  'hud-change':
    'grid [&>span]:col-start-1 [&>span]:row-start-1 [&>span]:text-inherit [&>span]:font-[inherit]',
  'canvas-viewport':
    'relative w-full aspect-[600/370] max-h-[430px] overflow-hidden focus-visible:outline-2 focus-visible:outline-ring',
  'compact-svg':
    'block h-full w-full font-sans [&_rect]:[vector-effect:non-scaling-stroke] [&_circle]:[vector-effect:non-scaling-stroke] [&_path]:[vector-effect:non-scaling-stroke] [&_text]:fill-[var(--diagram-ink)]',
  'diagram-zone':
    'fill-[var(--diagram-muted)]! text-[12px] font-medium tracking-[0.55px] max-[480px]:text-[14px]',
  'diagram-label': 'text-[16px] font-medium max-[480px]:text-[17px]',
  'diagram-heading': 'text-[18px] font-medium tracking-[-0.15px]',
  'diagram-small':
    'fill-[var(--diagram-muted)]! text-[13px] font-normal max-[480px]:text-[15px]',
  'diagram-balance':
    'text-[23px] font-medium tracking-[-0.25px] tabular-nums max-[480px]:text-[25px]',
  'diagram-value':
    'text-[21px] font-medium tracking-[-0.15px] tabular-nums max-[480px]:text-[23px]',
  'signer-title': 'text-[16px] font-medium max-[480px]:text-[17px]',
  'diagram-divider': 'fill-none stroke-[var(--diagram-line)] [stroke-width:1]',
  'diagram-icon':
    'fill-none text-[var(--diagram-muted)] stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]',
  'private-boundary':
    'fill-none stroke-[var(--diagram-line)] [stroke-width:1] [stroke-dasharray:4_6]',
  'diagram-wallet':
    '[&>rect]:fill-[var(--diagram-paper)] [&>rect]:stroke-[var(--diagram-blue)] [&>rect]:[stroke-width:1.4]',
  'diagram-ledger':
    '[&>rect]:fill-[var(--diagram-paper)] [&>rect]:stroke-[var(--diagram-line)] [&>rect]:[stroke-width:1.4]',
  'permission-paper':
    '[&>path:first-child]:fill-[var(--diagram-paper)] [&>path:first-child]:stroke-[var(--diagram-line)] [&>path:first-child]:[stroke-width:1.4]',
  'diagram-signer':
    '[&>rect]:fill-[var(--diagram-tint)] [&>rect]:stroke-[var(--diagram-blue)] [&>rect]:[stroke-width:1.1] [&_.diagram-icon]:text-[var(--diagram-blue)]',
  'diagram-route':
    'fill-none stroke-[var(--diagram-line)] [stroke-width:1.5] [stroke-dasharray:5_5]',
  'route-active':
    'stroke-[var(--diagram-blue)]! [stroke-width:2]! [stroke-dasharray:none]!',
  'network-check':
    '[&>circle:first-child]:fill-[var(--diagram-paper)] [&>circle:first-child]:stroke-[var(--diagram-line)] [&>circle:first-child]:[stroke-width:1.5]',
  'network-verifying':
    '[&>circle:first-child]:stroke-[var(--diagram-blue)]! [&_.peer-dot]:animate-[networkCheck_1.8s_ease-in-out_infinite] [&_.peer-dot:nth-of-type(3)]:[animation-delay:0.4s] [&_.peer-dot:nth-of-type(4)]:[animation-delay:0.8s]',
  'peer-dot':
    'fill-[var(--diagram-tint)] stroke-[var(--diagram-blue)] [stroke-width:1]',
  'peer-link': 'fill-none stroke-[var(--diagram-line)] [stroke-width:1]',
  'diagram-packet':
    '[&_rect]:fill-[var(--diagram-tint)] [&_rect]:stroke-[var(--diagram-blue)] [&_rect]:[stroke-width:1.2] [&_path]:fill-none [&_path]:stroke-[var(--diagram-blue)] [&_path]:[stroke-width:1]',
  'record-packet':
    '[&_rect]:fill-[var(--diagram-green-tint)]! [&_rect]:stroke-[var(--diagram-green)]! [&_path]:stroke-[var(--diagram-green)]!',
  'diagram-signature':
    '[&>circle]:fill-[var(--diagram-green-tint)] [&>circle]:stroke-[var(--diagram-green)] [&>circle]:[stroke-width:1.2] [&_.diagram-icon]:text-[var(--diagram-green)]',
  'signature-arriving':
    'animate-[signArrives_1.3s_ease-out] [&_.diagram-icon_path]:[stroke-dasharray:30] [&_.diagram-icon_path]:animate-[signStroke_1.3s_ease-out_both]',
  'prior-value':
    'animate-[priorRecord_1.4s_linear_forwards] motion-reduce:opacity-0!',
  'committed-value':
    'animate-[recordCommitted_1.4s_linear_both] fill-[var(--diagram-green)]! motion-reduce:opacity-100!',
  'commit-wash':
    'pointer-events-none fill-[var(--diagram-green-tint)] opacity-0 animate-[commitHighlight_2.5s_ease-out_both]',
  'read-arrival':
    'pointer-events-none fill-[var(--diagram-green-tint)] opacity-0 animate-[commitHighlight_2.5s_ease-out_both]',
  'diagram-finality':
    '[&>rect]:fill-[var(--diagram-green-tint)] [&>rect]:stroke-[var(--diagram-green)] [&>rect]:[stroke-width:1] [&_text]:fill-[var(--diagram-green)]!',
  'diagram-green': 'fill-[var(--diagram-green)]!',
  'diagram-amber': 'fill-[var(--diagram-amber)]!',
  'stale-view': 'fill-[var(--diagram-amber)]!',
  'component-missing': 'opacity-25',
  'lost-mark': '[&_.diagram-icon]:text-[var(--learn-danger)]',
  'component-exposed': '[&>rect]:stroke-[var(--learn-danger)]!',
  'backup-chip':
    '[&>rect]:fill-[var(--diagram-paper)] [&>rect]:stroke-[var(--diagram-line)] [&>rect]:[stroke-width:1]',
  'backup-missing':
    '[&>rect]:fill-[var(--learn-danger-bg)]! [&>rect]:stroke-[var(--learn-danger)]! [&_text]:fill-[var(--learn-danger)]!',
  'exposed-tag':
    '[&>rect]:fill-[var(--learn-danger-bg)] [&>rect]:stroke-[var(--learn-danger)] [&_text]:fill-[var(--learn-danger)]!',
  'control-area':
    'fill-[var(--diagram-paper)] stroke-[var(--diagram-blue)] [stroke-width:1.4]',
  'service-area':
    'fill-[var(--learn-amber-bg)]! stroke-[var(--diagram-amber)]!',
  'compact-toolbar':
    'flex flex-wrap items-center justify-between gap-2 px-3 pb-3 pt-1 [&>div]:ml-auto [&>span]:flex [&>span]:items-center [&>span]:gap-1 [&>span]:text-[11px] [&>span]:text-[var(--diagram-muted)] [&_i]:inline-block [&_i]:size-1.5 [&_i]:rounded-full [&_i]:bg-[var(--diagram-blue)] [&_i:nth-of-type(2)]:bg-[var(--diagram-green)] [&>div]:flex [&>div]:gap-1 [&_button]:grid [&_button]:size-9 [&_button]:place-items-center [&_button]:rounded-lg [&_button]:border [&_button]:border-[var(--diagram-line)] [&_button]:bg-[var(--diagram-paper)] [&_button]:text-[var(--diagram-ink)] [&_button:hover]:bg-[var(--diagram-tint)]',
  'auto-label': 'text-[10px] font-semibold',
  'diagram-zoomed':
    '[&_.canvas-viewport]:h-[430px] [&_.canvas-viewport]:aspect-auto [&_.canvas-viewport]:overflow-auto [&_.compact-svg]:min-h-[490px] [&_.compact-svg]:min-w-[800px]',
  'motion-paused': '[&_*]:[animation-play-state:paused]!',
  'concept-workbench':
    'data-[focus=wallet]:[&_.actor-wallet>rect]:[stroke-width:2.5] data-[focus=signer]:[&_.actor-signer>rect]:[stroke-width:2.5] data-[focus=ledger]:[&_.actor-ledger>rect]:stroke-[var(--diagram-blue)] data-[focus=ledger]:[&_.actor-ledger>rect]:[stroke-width:2.5]',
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
