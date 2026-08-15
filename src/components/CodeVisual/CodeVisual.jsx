import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsap'

export function CodeVisual() {
  const editor = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const float = gsap.to(editor.current, { y: -9, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    return () => float.kill()
  }, [])
  return <aside ref={editor} className="code-visual" aria-label="Decorative code editor visual"><div className="editor-top"><span /><span /><span /><b>portfolio.js</b></div><pre><code><i>const</i> <strong>ravi</strong> = {'{'}{`\n`}  role: <em>&apos;developer&apos;</em>,{`\n`}  curious: <mark>true</mark>,{`\n`}  builds: [<em>&apos;web&apos;</em>, <em>&apos;ai&apos;</em>]{`\n`}{'}'};</code></pre></aside>
}
