import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { adminSiteApi, assetUrl } from '../../../api'
import AdminLayout from '../components/AdminLayout'
import { Alert, Link, Spinner } from '../components/ui'
import VideoUploadCard from '../components/VideoUploadCard'
import { ADMIN_PATHS } from '../navigation'
import { DEFAULT_SPECIALITY_VIDEO } from '../../site/useSiteSettings'
import { SPECIALITY_VIDEO_PAGES } from '../../site/specialityVideos'

// The video under the introduction of each speciality page. A page without its own video plays the
// default speciality video, or the built-in one while no default is uploaded.
export default function SpecialityVideosView({ path }) {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState({ type: '', message: '' })

  useEffect(() => {
    let cancelled = false
    adminSiteApi
      .get()
      .then((data) => !cancelled && setSettings(data))
      .catch((err) => !cancelled && setStatus({ type: 'error', message: err.message }))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  const videos = settings?.specialityVideos || {}
  const cardProps = (key) => ({
    uploaded: videos[key] || '',
    upload: (file) => adminSiteApi.uploadSpecialityVideo(key, file),
    reset: () => adminSiteApi.resetSpecialityVideo(key),
    onSaved: (data, message) => {
      setSettings(data)
      setStatus({ type: 'success', message })
    },
    onError: (message) => setStatus({ type: 'error', message }),
  })

  return (
    <AdminLayout
      path={path}
      title="Speciality videos"
      actions={
        <Link
          to={ADMIN_PATHS.settings}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Settings</span>
        </Link>
      }
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <p className="text-sm text-slate-500">
          The video under the introduction on each speciality page (e.g. /speciality/hernia). It plays muted and on a loop, so
          short clips work best.
        </p>

        <Alert type={status.type || 'error'}>{status.message}</Alert>

        {loading ? (
          <Spinner label="Loading videos…" />
        ) : (
          settings && (
            <>
              <VideoUploadCard
                title="Default speciality video"
                description="Plays on every speciality page that has no video of its own below."
                fallbackSrc={DEFAULT_SPECIALITY_VIDEO}
                {...cardProps('default')}
              />

              <section className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Speciality pages</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {SPECIALITY_VIDEO_PAGES.map(({ key, title }) => (
                    <VideoUploadCard
                      key={key}
                      title={title}
                      description={videos[key] ? 'This page plays its own video.' : 'Plays the default speciality video.'}
                      fallbackSrc={videos.default ? assetUrl(videos.default) : DEFAULT_SPECIALITY_VIDEO}
                      fallbackLabel="Default video"
                      {...cardProps(key)}
                    />
                  ))}
                </div>
              </section>
            </>
          )
        )}
      </div>
    </AdminLayout>
  )
}
