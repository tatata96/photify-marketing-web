import { useEffect, useState, type FormEvent } from 'react'
import { getFeedbackOptions, submitFeedback, type FeedbackOption } from '../feedbackApi'
import { useT } from '../i18n'

export default function FeedbackPage() {
  const { t } = useT()
  const [options, setOptions] = useState<FeedbackOption[] | null>(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [loadCount, setLoadCount] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [comment, setComment] = useState('')
  const [errorKey, setErrorKey] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    let ignore = false
    getFeedbackOptions()
      .then((next) => {
        if (ignore) return
        setOptions(next)
        setSelected(prev => prev.filter(id => next.some(option => option.id === id)))
      })
      .catch(() => {
        if (!ignore) setLoadFailed(true)
      })
    return () => { ignore = true }
  }, [loadCount])

  const reload = () => {
    setOptions(null)
    setLoadFailed(false)
    setLoadCount(count => count + 1)
  }

  const toggle = (id: number) => {
    setSelected(prev => prev.includes(id) ? prev.filter(other => other !== id) : [...prev, id])
    setErrorKey('')
  }

  const empty = !selected.length && !comment.trim()

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (empty || submitting) return

    setSubmitting(true)
    setErrorKey('')

    try {
      const result = await submitFeedback(selected, comment)
      if (result === 'ok') {
        setSubmitted(true)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else if (result === 'rate_limited') {
        setErrorKey('feedback.error.rateLimited')
      } else if (result === 'stale_choices') {
        setErrorKey('feedback.error.stale')
        reload()
      } else {
        setErrorKey('feedback.error.submit')
      }
    } catch {
      setErrorKey('feedback.error.submit')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="start">
      <div className="start-bg-pattern" />
      <div className="start-bg-glow" />

      <div className="container">
        <div className="start-card create-card feedback-card">
          {submitted ? (
            <div className="start-success" role="status" aria-live="polite">
              <div className="start-success-icon" aria-hidden="true">✓</div>
              <h1 className="start-success-title">{t('feedback.success.title')}</h1>
              <p className="start-success-text">{t('feedback.success.text')}</p>
            </div>
          ) : (
            <form className="start-form create-form" onSubmit={onSubmit}>
              <div className="start-form-header">
                <h1 className="start-form-title">{t('feedback.title')}</h1>
                <p className="start-form-sub">{t('feedback.sub')}</p>
              </div>

              {loadFailed ? (
                <div className="start-submit-error feedback-load-error" role="alert">
                  <span>{t('feedback.error.load')}</span>
                  <button type="button" className="btn btn-outline" onClick={reload}>
                    {t('feedback.retry')}
                  </button>
                </div>
              ) : !options ? (
                <p className="start-form-sub" role="status">{t('feedback.loading')}</p>
              ) : options.length > 0 && (
                <div className="create-addons-list" role="group" aria-label={t('feedback.title')}>
                  {options.map((option) => {
                    const isSelected = selected.includes(option.id)
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className={`create-addon${isSelected ? ' is-selected' : ''}`}
                        onClick={() => toggle(option.id)}
                        role="checkbox"
                        aria-checked={isSelected}
                      >
                        <span className="create-addon-check" aria-hidden="true">{isSelected && '✓'}</span>
                        <span className="create-addon-copy">
                          <span className="create-addon-top">
                            <strong>{option.title}</strong>
                          </span>
                          {option.description && <small>{option.description}</small>}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              <div className="start-field">
                <label htmlFor="feedback-comment">{t('feedback.comment')}</label>
                <textarea
                  id="feedback-comment"
                  value={comment}
                  maxLength={2000}
                  onChange={(ev) => { setComment(ev.target.value); setErrorKey('') }}
                />
              </div>

              <button type="submit" className="btn btn-primary start-submit" disabled={empty || submitting}>
                {submitting ? t('start.submitting') : t('feedback.submit')}
              </button>
              {errorKey && <div className="start-submit-error" role="alert">{t(errorKey)}</div>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
