import { defineField, defineType } from "sanity";
import { imageWithAlt } from "./objects";

export const award = defineType({
  name: "award",
  title: "Award / Recognition",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      initialValue: "Award",
      options: {
        list: [
          "Award",
          "Professional certification",
          "Certificate of completion",
          "Certificate of participation",
          "Certificate of appreciation",
          "Other recognition",
          // Keep existing category values valid for older documents.
          "Recognition",
          "Program",
          "Speaking",
          "Leadership",
          "Community"
        ]
      },
      description: "Use the certificate category that best describes the recognition."
    }),
    defineField({ name: "organization", title: "Issuing organization", type: "string" }),
    defineField({ name: "year", title: "Year", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "date", title: "Date issued (if known)", type: "date" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({
      name: "certificateFile",
      title: "Certificate",
      type: "file",
      options: { accept: "application/pdf,image/*" },
      description: "Upload a public-facing PDF or image of the certificate. Remove private information before publishing."
    }),
    defineField({ name: "image", title: "Recognition photo", ...imageWithAlt }),
    defineField({
      name: "link",
      title: "Verification / external link",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] })
    }),
    defineField({
      name: "relatedProject",
      title: "Related project",
      type: "reference",
      to: [{ type: "project" }]
    }),
    defineField({
      name: "relatedActivity",
      title: "Related activity",
      type: "reference",
      to: [{ type: "activity" }]
    }),
    defineField({
      name: "showOnHomepage",
      title: "Featured milestone",
      type: "boolean",
      initialValue: false,
      description: "Enable to show on the homepage. Older entries without this setting remain visible; explicitly switch it off to hide them."
    }),
    defineField({
      name: "milestoneSummary",
      title: "Short milestone summary",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(150),
      description: "Optional short text for the homepage card. The full description stays on the About page."
    }),
    defineField({ name: "featured", title: "Legacy featured", type: "boolean", hidden: true })
  ],
  orderings: [
    {
      title: "Newest first",
      name: "yearDesc",
      by: [{ field: "year", direction: "desc" }, { field: "date", direction: "desc" }]
    }
  ],
  preview: {
    select: {
      title: "title",
      category: "category",
      year: "year",
      organization: "organization",
      media: "image"
    },
    prepare({ title, category, year, organization, media }) {
      return {
        title,
        subtitle: [category, organization, year].filter(Boolean).join(" • "),
        media
      };
    }
  }
});
