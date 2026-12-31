export interface WorkPhoneProps {
  image: string
}

export default function WorkPhone({ image }: WorkPhoneProps) {
  return (
    <div className="snap-start xl:snap-center shrink-0">
      <figure className="w-full max-w-[250px] lg:max-w-[300px] h-auto mx-auto flex">
        <img src={image} alt="" className="w-full h-[300px] md:h-[400px] lg:h-[500px] object-contain" />
      </figure>
    </div>
  )
}
