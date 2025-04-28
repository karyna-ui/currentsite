export const resolveLink = (link) => {
  if (typeof link === String) return link

  let finalLink

  if (link.linktype === 'url' || link.linktype === 'asset') {
    finalLink = link.url
  } else if (link.linktype === 'email') {
    finalLink = `mailto:${link.email}`
  } else if (link.linktype === 'story') {
    finalLink = link.story?.url || link.cached_url
    if (!finalLink.startsWith('/')) {
      finalLink = '/' + finalLink
    }
  }

  if (link.anchor) {
    finalLink += `#${link.anchor}`
  }

  return finalLink
}
