import type ruMessages from "@/messages/ru.json";

type Messages = typeof ruMessages;

declare global {
  // Строгая типизация ключей переводов next-intl по эталонному словарю ru.json
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface IntlMessages extends Messages {}
}
