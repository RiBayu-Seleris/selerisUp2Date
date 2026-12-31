import singlePhoneImage from '@/assets/Products/images/Single-Phone.png'

export default function PhoneHero() {
  return (
    <div className="w-full h-auto flex flex-row gap-x-1 md:gap-x-5 lg:gap-x-10 justify-center items-center">
      <figure className="w-auto max-w-max h-auto flex">
        <img
          src={singlePhoneImage}
          alt=""
          className="w-full h-[180px] md:h-[280px] lg:h-[400px] object-contain drop-shadow-[-5px_8px_5px_rgba(0,0,0,0.15)] md:drop-shadow-[-10px_10px_10px_rgba(0,0,0,0.3)] lg:drop-shadow-[-20px_10px_10px_rgba(0,0,0,0.25)]"
        />
      </figure>
      <figure className="w-auto max-w-max h-auto flex">
        <img
          src={singlePhoneImage}
          alt=""
          className="w-full h-[250px] md:h-[400px] lg:h-[500px] object-contain drop-shadow-[-5px_8px_5px_rgba(0,0,0,0.15)] md:drop-shadow-[-10px_10px_10px_rgba(0,0,0,0.3)] lg:drop-shadow-[-20px_10px_10px_rgba(0,0,0,0.25)]"
        />
      </figure>
      <figure className="w-auto max-w-max h-auto flex">
        <img
          src={singlePhoneImage}
          alt=""
          className="w-full h-[180px] md:h-[280px] lg:h-[400px] object-contain drop-shadow-[-5px_8px_5px_rgba(0,0,0,0.15)] md:drop-shadow-[-10px_10px_10px_rgba(0,0,0,0.3)] lg:drop-shadow-[-20px_10px_10px_rgba(0,0,0,0.25)]"
        />
      </figure>
    </div>
  )
}
