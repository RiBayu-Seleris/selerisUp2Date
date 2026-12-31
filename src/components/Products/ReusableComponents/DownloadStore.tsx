import playstore from '@/assets/images/playstore.png'

export default function DownloadStore() {
  return (
    <div className="w-full h-auto flex flex-row justify-center max-smallest:px-0 px-8 sm:px-20 md:px-0 gap-x-10">
      <div className="w-full h-full flex justify-center">
        <a
          href="https://play.google.com/store/search?q=blooxia&c=apps&hl=id"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full h-auto justify-start"
        >
          <figure className="w-full h-auto shadow-2xl">
            <img
              src={playstore}
              alt="Playstore"
              className="w-full h-full object-contain object-center"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </a>
      </div>
      <div className="relative group w-full h-full" />
    </div>
  )
}
