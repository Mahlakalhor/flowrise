import { TestimonialCard } from "./TestimonialCard";

export const TestimonialsSection = () => {
  return (
    <section className="px-4 py-10 ">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-9">
          What our users say
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <TestimonialCard
            text="Flowrise has made burnout a thing of the past. It's a game-changer for work-life balance. It's not just a productivity app—it's a lifestyle enhancer."
            name="Ayesha W."
            role="Digital Marketing Specialist"
            image="/Img/profile2.png"
          />

          <TestimonialCard
            text="Before Flowrise, I was always running against the clock. Now, I work in harmony with my natural rhythms. My productivity and wellbeing have never been better!"
            name="Mark R."
            role="Nonprofit Founder"
            image="/Img/profile3.png"
          />

          <TestimonialCard
            text="Flowrise has revolutionized my workday! It adapts to my energy and helps me optimize my daily tasks. I'm more productive and happier than ever!"
            name="Emily W."
            role="UX Designer"
            image="/Img/profile1.png"
          />
        </div>
      </div>
    </section>
  );
};
