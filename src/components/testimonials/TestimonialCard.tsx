type TestimonialCardProps = {
  text: string;
  name: string;
  role: string;
  image: string;
};

export const TestimonialCard = ({
  text,
  name,
  role,
  image,
}: TestimonialCardProps) => {
  return (
    <div className=" bg-white shadow-lg rounded-lg px-8 md:px-14 py-10 md:py-16 grid content-between">
      <p className="text-xl md:text-2xl font-normal font-body text-slate-600 mb-8">
        "{text}"
      </p>

      <div className="flex items-center">
        <img
          src={image}
          alt={`${name}'s Picture`}
          width={56}
          height={56}
          className="rounded-full mr-4 aspect-square"
        />

        <div>
          <p className="text-base font-medium text-slate-700">{name}</p>
          <p className="text-base text-slate-600">{role}</p>
        </div>
      </div>
    </div>
  );
};
