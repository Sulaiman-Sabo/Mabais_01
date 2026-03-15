import { InformationCircleIcon } from "@heroicons/react/24/solid";

type NotificationAlertProps = {
  message: string;
};

export function NotificationAlert({ message }: NotificationAlertProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-start gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-sm text-brand-800"
    >
      <InformationCircleIcon className="mt-0.5 h-5 w-5 flex-shrink-0" />
      <p>{message}</p>
    </div>
  );
}
