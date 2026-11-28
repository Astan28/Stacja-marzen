import {
  DefaultNodeTypes,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'
import React from 'react'

import { pagePath } from '@/utilities/resolveLink'

/** The linked page, or null when visitors cannot open it (unpublished or deleted). */
const linkedPage = (linkNode: SerializedLinkNode) => {
  const value = linkNode.fields.doc?.value
  return typeof value === 'object' && value?.slug ? { slug: String(value.slug) } : null
}

const linkConverters = LinkJSXConverter({
  internalDocToHref: ({ linkNode }) => pagePath(linkedPage(linkNode)!.slug),
})

const jsxConverters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...linkConverters,
  link: (args) => {
    // Keep the words, drop the link
    if (args.node.fields.linkType === 'internal' && !linkedPage(args.node)) {
      return <>{args.nodesToJSX({ nodes: args.node.children })}</>
    }

    return typeof linkConverters.link === 'function'
      ? linkConverters.link(args)
      : linkConverters.link
  },
})

type Props = {
  data: DefaultTypedEditorState
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  return <ConvertRichText converters={jsxConverters} {...props} />
}
