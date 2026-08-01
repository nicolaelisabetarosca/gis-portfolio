function EducationCards({
  university,
  degree,
  years,
  description,
  dissertation,
}) {
  return (
    <article>

      <div className="flex items-center gap-4 mb-8">

        <div className="w-4 h-4 rounded-full bg-emerald-600"></div>

        <p className="uppercase tracking-[0.2em] text-sm font-semibold text-emerald-700">
          {years}
        </p>

      </div>

      <div className="border-l-2 border-emerald-200 pl-8 ml-2">

        <h3 className="text-3xl font-bold leading-tight">
          {degree}
        </h3>

        <p className="text-lg text-gray-600 mt-3">
          {university}
        </p>

        <p className="mt-8 text-gray-600 leading-8">
          {description}
        </p>

        <div className="mt-10">

          <p className="uppercase tracking-[0.25em] text-xs text-gray-500">
            Dissertation
          </p>

          <p className="italic text-gray-700 mt-3 leading-7">
            {dissertation}
          </p>

        </div>

      </div>

    </article>
  );
}

export default EducationCards;