import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { adminSiteApi } from '../../../api'
import AdminLayout from '../components/AdminLayout'
import { Alert, Link, Spinner } from '../components/ui'
import VideoUploadCard from '../components/VideoUploadCard'
import { ADMIN_PATHS } from '../navigation'
import { DEFAULT_VIDEOS } from '../../site/useSiteSettings'

const VIDEOS = [
  {
    key: 'intro',
    title: 'Welcome intro video',
    description:
      'Plays full screen behind the logo and the "Explore Ejaz Hospital" button the first time a visitor opens the home page in a browser session.',
  },
  {
    key: 'hero',
    title: 'Home page header video',
    description: 'Plays in the background of the home page header, behind the stats bar.',
  },
]

// The website's two background videos. Each can be replaced with an upload or put back to the built-in video.
export default function SiteVideosView({ path }) {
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

  return (
    <AdminLayout
      path={path}
      title="Website videos"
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
      <div className="mx-auto max-w-4xl space-y-6">
        <Alert type={status.type || 'error'}>{status.message}</Alert>

        {loading ? (
          <Spinner label="Loading videos…" />
        ) : (
          settings &&
          VIDEOS.map((video) => (
            <VideoUploadCard
              key={video.key}
              title={video.title}
              description={video.description}
              uploaded={settings[`${video.key}Video`]}
              fallbackSrc={DEFAULT_VIDEOS[video.key]}
              upload={(file) => adminSiteApi.uploadVideo(video.key, file)}
              reset={() => adminSiteApi.resetVideo(video.key)}
              onSaved={(data, message) => {
                setSettings(data)
                setStatus({ type: 'success', message })
              }}
              onError={(message) => setStatus({ type: 'error', message })}
            />
          ))
        )}
      </div>
    </AdminLayout>
  )
}
