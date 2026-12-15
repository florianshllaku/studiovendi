export default function AboutPage() {
  return (
    <main className="bg-white text-black font-light flex-1">
      {/* Hero — full viewport like the projects; on phones a portrait version keeps the whole V centred */}
      <div className="relative w-full h-screen mb-16 lg:mb-24 overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/about-hero-mobile.webp" />
          <img
            src="/images/about-hero.jpg"
            alt="Studio Vendi illuminated logo fixture"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>
      </div>

      {/* Intro Section */}
      <div className="px-6 lg:px-12 pb-20">
        <div className="max-w-4xl mb-20">
          <h1 className="text-4xl lg:text-6xl font-bold mb-10 lowercase">about us</h1>

          <div className="space-y-8">
            <p className="text-base leading-relaxed text-justify font-light">
              <span className="font-bold">studiovendi</span> is a multidisciplinary design
              studio founded in 2024, working across architecture, interior design, graphic
              design, illustration, and 3D visualization.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              Each project is approached as a process of exploration—where form, material, and
              context are developed into solutions with meaning and identity.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              Based in Prishtinë and collaborating with partners in Germany, Switzerland, and
              Norway, <span className="font-bold">studiovendi</span> operates across different
              scales and contexts, delivering projects both locally and internationally.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              Our work is supported by a strong technical foundation. We implement BIM
              methodologies across varying levels of development and information, adapting
              workflows to meet specific client and project requirements. From early concept
              stages to construction documentation and asset management, our focus remains on
              efficiency, accuracy, and quality.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              We develop projects ranging from small to large scale, using advanced modeling and
              visualization tools to create precise and data-rich 3D representations. Our
              expertise includes architectural modeling, high-end visualizations, and
              Scan-to-BIM processes based on point cloud data from existing structures.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              In parallel, we engage in brand strategy and visual communication—developing
              identities, campaigns, and design systems that extend beyond spatial design.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              For us, design is structure, thought, and intent. We work closely with our
              clients throughout every phase of the project, ensuring clarity, collaboration,
              and consistency. We believe that strong communication and commitment to quality
              are essential to delivering work that is both precise and lasting.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mb-20">
          <div className="space-y-8">
            <p className="text-base leading-relaxed text-justify font-light">
              <span className="font-bold">digitalvendi</span> is the digital design branch of{" "}
              <span className="font-bold">studiovendi</span>, an Architecture &amp; Multidisciplinary
              Design Office based in Prishtinë. While <span className="font-bold">studiovendi</span> brings
              together architecture, interior design and multidisciplinary creative practices,{" "}
              <span className="font-bold">digitalvendi</span> focuses on the visual and digital side of
              design — creating identities, graphics and visual experiences for brands, businesses and
              creative projects.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              We believe that good design starts with a clear idea and develops through a strong visual
              language. Our work covers a wide range of disciplines, including brand identity, logo design,
              graphic design, art direction, illustration, campaign design, digital content and visual
              communication. We combine conceptual thinking with a refined approach to typography,
              composition, imagery, colour and detail to create distinctive and coherent visual systems.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              From developing a brand from the ground up to creating individual visual assets, we work
              across different scales and formats depending on the needs of each project. Our process is
              built around understanding the character, goals and audience of a brand, translating them
              into a visual identity that is both meaningful and consistent across different platforms.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              As part of <span className="font-bold">studiovendi</span>,{" "}
              <span className="font-bold">digitalvendi</span> benefits from a multidisciplinary environment
              where architecture, interior, graphic and digital design intersect. This allows us to
              approach visual communication from different perspectives and create work that goes beyond
              individual graphics — building complete visual experiences that connect concept, form and
              communication.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              We work with both emerging and established brands, collaborating closely with our clients
              throughout every stage of the creative process. From the initial concept and strategy to the
              final execution, we value clear communication, attention to detail and a shared understanding
              of the project&apos;s direction.
            </p>

            <p className="text-base leading-relaxed text-justify font-light">
              At <span className="font-bold">digitalvendi</span>, we are driven by curiosity,
              experimentation and a commitment to quality. We aim to create work that is thoughtful,
              distinctive and relevant — helping brands communicate who they are, what they stand for and
              how they want to be perceived.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
