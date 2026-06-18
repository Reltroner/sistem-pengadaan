export default function PagePlaceholder({
  title,
  description,
  items
}: {
  title: string;
  description: string;
  items?: string[];
}) {
  return (
    <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6 sm:p-8">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold leading-7 text-gray-900">{title}</h2>
        <p className="mt-4 text-base leading-6 text-gray-600">{description}</p>
        
        {items && items.length > 0 && (
          <div className="mt-6 border-t border-gray-100 pt-6">
            <h3 className="text-sm font-medium text-gray-900">Module Requirements</h3>
            <ul className="mt-4 space-y-3">
              {items.map((item, idx) => (
                <li key={idx} className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
