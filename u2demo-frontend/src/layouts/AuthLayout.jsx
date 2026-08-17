import logoUrl from '../assets/logo.svg'
import communityIllustration from '../assets/community_illustration.svg'

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-page-bg p-4 sm:p-8">
      <div className="flex min-h-[85vh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl shadow-xl sm:flex-row">
        <div
          className="flex flex-col items-center justify-center px-8 py-12 text-center sm:w-1/2 sm:px-16 sm:py-16"
          style={{ background: 'linear-gradient(135deg, #8159a4, #4b8cc6)' }}
        >
          <img src={logoUrl} alt="U2DEMO" className="h-20 w-auto brightness-0 invert" />
          <p className="mt-10 text-4xl font-bold leading-snug text-white">
            Empowering Citizens
            <br />
            through Energy Sharing
          </p>
          <img
            src={communityIllustration}
            alt=""
            className="mt-12 hidden h-auto w-full max-w-md sm:block"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-1 flex-col justify-center bg-white px-8 py-12 sm:px-16 sm:py-16">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  )
}
