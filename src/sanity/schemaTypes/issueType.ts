import { defineArrayMember, defineField, defineType } from 'sanity'

export const issueType = defineType({
  name: 'issue',
  title: 'Issue',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issueNumber',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'publishDate',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        }),
      ],
    }),
    defineField({
      name: 'articles',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'article' }],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Issue number, newest first',
      name: 'issueNumberDesc',
      by: [{ field: 'issueNumber', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', number: 'issueNumber', media: 'coverImage' },
    prepare({ title, number, media }) {
      return { title, subtitle: number ? `Issue #${number}` : '', media }
    },
  },
})