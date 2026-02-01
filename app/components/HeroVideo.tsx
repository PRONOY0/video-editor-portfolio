import { topSixProjectVideos } from "../data/data"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const HeroVideo = () => {
  const toEmbedUrl = (url: string) => {
    const match = url.match(/shorts\/([^?]+)/)
    if (!match) return null

    const id = match[1]
    return `https://www.youtube.com/embed/${id}?controls=0&modestbranding=1&rel=0`
  }

  return (
    <Carousel
      className="w-full max-w-full"
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <div className="flex w-full justify-between mb-6 items-center">
        <p className="w-fit text-lg font-medium text-gray-600">—— Highlighted edits</p>
        <p className="text-lg font-medium text-gray-500">(01)</p>
      </div>
      <CarouselContent className="-ml-4">
        {topSixProjectVideos.map((videoUrl) => {
          const embedUrl = toEmbedUrl(videoUrl)
          if (!embedUrl) return null

          return (
            <CarouselItem
              key={videoUrl}
              className="pl-4 basis-91.25 mx-4"
            >
              <div className="relative w-full max-w-91.25 aspect-9/16 overflow-hidden lg:rounded-2xl">
                <iframe
                  src={embedUrl}
                  title="YouTube Short"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

            </CarouselItem>
          )
        })}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

export default HeroVideo
