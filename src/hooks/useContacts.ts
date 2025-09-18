import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

const ContactSchema = z.object({
  id: z.number(),
  firstName: z.string().nullish(),
  lastName: z.string().nullish(),
  name: z.string().nullish(),
  number: z.string().nullish(), // preprocess
});

const ContactsResponseSchema = z.object({
  contacts: z.array(ContactSchema),
});
export type Contact = z.infer<typeof ContactSchema>;
export type ContactsResponse = z.infer<typeof ContactsResponseSchema>;

const transformData = (contacts: Contacts) => {
  return contacts.map((contact) => ({
    ...contact,
    name:
      contact.name ??
      [contact.firstName, contact.lastName].filter(Boolean).join(" "),
  }));
};

export const useContacts = () => {
  const { data } = useQuery({
    queryKey: ["key"],
    queryFn: async () => {
      try {
        const response = await fetch(
          "https://mp88b8ddc95fd78f77f4.free.beeceptor.com/contacts"
        );
        if (response.ok) {
          const data = await response.json();
          const result = ContactsResponseSchema.parse(data);
          return transformData(result.contacts);
        }
      } catch (error) {
        console.error(error);
        throw error;
      }
    },
  });

  return {
    contacts: data,
  };
};
