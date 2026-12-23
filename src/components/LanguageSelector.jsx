export default function LanguageSelector({ value, onChange, languages, id }) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-11 max-w-full rounded-xl border-0 bg-white px-3 text-sm font-bold text-slate-700 outline-none ring-1 ring-violet-100 transition focus:ring-2 focus:ring-violet-500"
    >
      {languages.map((language) => (
        <option key={language.code} value={language.code}>
          {language.name}
        </option>
      ))}
    </select>
  )
}
