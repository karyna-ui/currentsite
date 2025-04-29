// https://www.npmjs.com/package/storyblok-rich-text-react-renderer

import { Link } from 'app/(components)/link'
import { Media } from 'app/(components)/media'
import { Image } from 'app/(components)/media/image'
import {
  MARK_ANCHOR,
  MARK_LINK,
  NODE_IMAGE,
  render,
} from 'storyblok-rich-text-react-renderer'

/**
 * Normalizes weird inconsistencies in richtext links from storyblok.
 *
 * Note: I tried to fix this by updating the `resolve_links` and/or `resolve_relations` for the
 * content delivery api requests, but for some reason links in richtext just don't receive the full
 * link object compared to links outside of richtext.
 */
const resolveMarkLink = (link) => {
  // The `email` attribute is missing in richtext links.
  if (link.linktype === 'email') {
    return `mailto:${link.href}`
  }

  // The leading `/` is inconsistent in richtext links - normalize it.
  if (link.linktype === 'story' && !link.href.startsWith('/')) {
    return `/${link.href}`
  }

  return link.href
}

export function renderRichText(
  content,
  { markResolvers = {}, nodeResolvers = {}, blokResolvers = {} } = {},
) {
  return render(content, {
    markResolvers: {
      [MARK_LINK]: (children, link) =>
        children && <Link href={resolveMarkLink(link)}>{children}</Link>,
      [MARK_ANCHOR]: (children, { id }) => <span id={id}>{children}</span>,
      ...markResolvers,
    },
    nodeResolvers: {
      [NODE_IMAGE]: (children, { src, alt }) =>
        src && <Image src={src} alt={alt} />,
      ...nodeResolvers,
    },
    blokResolvers: {
      ['container-list-item']: (props) => (
        <p className="container-list-item blog-body">{props.text}</p>
      ),
      ['inline-media']: (props) => (
        <div className="inline-media">
          <Media blok={props} naturalAspect />
          <p className="label-s">{props.caption}</p>
        </div>
      ),
      ...blokResolvers,
    },
  })
}

export function RichText({
  content,
  markResolvers = {},
  nodeResolvers = {},
  blokResolvers = {},
}) {
  return renderRichText(content, {
    markResolvers,
    nodeResolvers,
    blokResolvers,
  })
}
