import { useEffect, useState } from 'react'

export default function useTypewriter(
  words,
  { typeSpeed = 75, deleteSpeed = 40, holdTime = 1700 } = {},
) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words.length) return undefined
    const word = words[index % words.length]

    if (!isDeleting && text === word) {
      const hold = setTimeout(() => setIsDeleting(true), holdTime)
      return () => clearTimeout(hold)
    }

    if (isDeleting && text === '') {
      setIsDeleting(false)
      setIndex((current) => (current + 1) % words.length)
      return undefined
    }

    const next = isDeleting
      ? word.slice(0, Math.max(0, text.length - 1))
      : word.slice(0, text.length + 1)

    const timer = setTimeout(
      () => setText(next),
      isDeleting ? deleteSpeed : typeSpeed,
    )
    return () => clearTimeout(timer)
  }, [text, isDeleting, index, words, typeSpeed, deleteSpeed, holdTime])

  return text
}
