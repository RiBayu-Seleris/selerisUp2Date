import loadingAnimation from '@/assets/images/loading.webm'

export default function BlogLoadingVideo() {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      aria-hidden="true"
      onContextMenu={(event) => {
        event.preventDefault()
      }}
      className="w-[250px] md:w-[300px] lg:w-[200px] h-auto object-contain"
    >
      <source src={loadingAnimation} type="video/webm" />
    </video>
  )
}
