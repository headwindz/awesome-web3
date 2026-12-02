import { learnClass } from './styles'
import { Fragment, type ReactNode } from 'react'
import type { ContentBlock, Inline } from '@/data/learn/course'
function InlineContent({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((node, index) => {
        if (typeof node === 'string')
          return <Fragment key={index}>{node}</Fragment>
        const children = <InlineContent nodes={node.children} />
        if (node.type === 'break') return <br key={index} />
        if (node.type === 'strong')
          return <strong key={index}>{children}</strong>
        if (node.type === 'link')
          return (
            <a
              key={index}
              href={node.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          )
        return <Fragment key={index}>{children}</Fragment>
      })}
    </>
  )
}
export function LessonContent({
  blocks,
  experiment,
}: {
  blocks: ContentBlock[]
  experiment: ReactNode
}) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'experiment':
            return <Fragment key={index}>{experiment}</Fragment>
          case 'heading':
            return (
              <h3 className={learnClass('prose-heading')} key={index}>
                {block.text}
              </h3>
            )
          case 'paragraph':
            return (
              <p
                className={learnClass(
                  block.source ? 'source-note' : 'lesson-paragraph'
                )}
                key={index}
              >
                <InlineContent nodes={block.content} />
              </p>
            )
          case 'callout':
            return (
              <div className={learnClass('takeaway')} key={index}>
                <InlineContent nodes={block.content} />
              </div>
            )
          case 'list':
            return (
              <ul className={learnClass('lesson-list')} key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <InlineContent nodes={item} />
                  </li>
                ))}
              </ul>
            )
          case 'table':
            return (
              <div className={learnClass('table-scroll')} key={index}>
                <table className={learnClass('term-table')}>
                  <thead>
                    <tr>
                      {block.rows[0].map((cell, i) => (
                        <th key={i}>{cell}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.slice(1).map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'details':
            return (
              <details className={learnClass('lesson-details')} key={index}>
                <summary>{block.title}</summary>
                <LessonContent blocks={block.blocks} experiment={null} />
              </details>
            )
        }
      })}
    </>
  )
}
