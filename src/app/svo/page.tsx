import { SectionHub } from "@/components/SectionHub";
import { SupportForm } from "@/components/SupportForm";

export default function SvoPage() {
  return (
    <SectionHub
      sectionHref="/svo"
      kicker="Особое служение прихода"
      title="Участникам СВО и их семьям"
      lead="Молитвенная и духовная поддержка воинов, забота о семьях и близких, проверенные контакты церковных и социальных служб."
      accent="birch"
      extraContent={
        <div className="rounded-sm border border-birch/50 bg-pure p-6 sm:p-10">
          <span className="accent-kicker">Обратная связь</span>
          <h2 className="mt-2 font-serif text-3xl font-medium text-graphite">
            Оставить обращение или подать имена на молитву
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Обращение передаётся ответственному клирику и координатору службы «Чистое сердце».
            (В текущей версии форма работает как интерактивный прототип.)
          </p>
          <div className="mt-6">
            <SupportForm />
          </div>
        </div>
      }
    />
  );
}
