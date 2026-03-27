export default function ServiceCard({ service, index }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center card-hover">
      <div className="w-20 h-20 mb-4">
        <img src={service.image} alt={service.title} className="w-full h-full object-contain" loading="lazy" />
      </div>
      <h3 className="text-xl font-semibold text-brand-navy mb-2">{service.title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
    </div>
  );
}
