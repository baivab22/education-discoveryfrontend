import { NextResponse } from 'next/server'

export function middleware(request) {
  const { nextUrl } = request

  if (!nextUrl.searchParams.has('_rsc')) {
    return NextResponse.next()
  }

  const accept = request.headers.get('accept') || ''
  const isRscRequest =
    request.headers.get('rsc') === '1' ||
    accept.includes('text/x-component')

  if (isRscRequest) {
    return NextResponse.next()
  }

  const cleanUrl = nextUrl.clone()
  cleanUrl.searchParams.delete('_rsc')
  return NextResponse.redirect(cleanUrl, 307)
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)'
}

