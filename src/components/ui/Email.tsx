import { CONTACT_EMAIL } from "@/lib/site";

/** The contact address. On a narrow card it breaks before the @, not mid-word. */
export function Email() {
  const [name, domain] = CONTACT_EMAIL.split("@");
  return (
    <bdi dir="ltr">
      {name}
      <wbr />@{domain}
    </bdi>
  );
}
