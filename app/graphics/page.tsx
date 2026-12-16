import { ProjectGrid } from "@/components/project-grid"
import { graphicsProjects } from "@/lib/graphics-projects"

export default function GraphicsPage() {
  return (
    <main className="pb-20 bg-background flex-1">
      {/* Hero — full viewport, same as interiors */}
      <div className="relative w-full h-screen mb-16 lg:mb-24 pt-[72px] flex items-center justify-center bg-black overflow-hidden">
        {/* Phones get the portrait cut filling the screen; the browser picks one source, so only one file downloads */}
        <video
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          className="w-full h-full object-cover md:w-auto md:h-auto md:max-w-full md:max-h-full md:object-contain pointer-events-none select-none"
        >
          <source media="(max-width: 767px)" src="/images/graphics/v_ad-mobile.mp4" type="video/mp4" />
          <source src="/images/graphics/v_ad.mp4" type="video/mp4" />
        </video>
        <div className="absolute bottom-10 left-6 lg:left-12">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase font-light mb-2">studiovendi</p>
          <h1 className="text-white text-5xl lg:text-7xl font-bold lowercase">graphics</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 lg:px-12">
        <div className="space-y-8 font-light text-base leading-relaxed text-justify">
          <p>
            Every brand begins as an idea long before it becomes a logo.{" "}
            <span className="font-bold lowercase">digitalvendi</span>, the digital design side of{" "}
            <span className="font-bold lowercase">studiovendi</span>, works in that early space, where meaning is
            still being shaped and where the right form can be found with patience rather than force.
          </p>
          <p>
            We approach identity as a form of listening. A name, a business or a story already holds a tone of its
            own, and our task is to give it a visual language that feels honest to it. Sometimes that language is a
            single quiet mark. Sometimes it is a fully drawn world, built by hand, with color and character.
          </p>
          <p>
            What we value most is clarity. A good identity does not need to explain itself or compete for attention.
            It should be easy to recognise, comfortable to live with, and strong enough to stay relevant as the work
            around it grows.
          </p>
          <p>
            For us, design is less about decoration and more about care: for detail, for the people who will meet
            the work, and for the idea at its center.
          </p>
        </div>
      </div>

      <ProjectGrid projects={graphicsProjects} basePath="/graphics" />
    </main>
  )
}
