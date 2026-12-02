import { defineField, defineType } from 'sanity'

export const breakingNewsType = defineType({
  name: 'breakingNews',
  title: 'Breaking News',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: 'linkedArticle',
      type: 'reference',
      to: [{ type: 'article' }],
      description: 'Optional. The banner links here if set.',
    }),
    defineField({
      name: 'active',
      type: 'boolean',
      initialValue: true,
      description: 'Turn off to retire the banner without deleting it.',
    }),
    defineField({
      name: 'expiresAt',
      type: 'datetime',
      description: 'Optional. The banner hides after this time.',
    }),
  ],
  preview: {
    select: { title: 'headline', active: 'active' },
    prepare({ title, active }) {
      return { title, subtitle: active ? 'Active' : 'Inactive' }
    },
  },
})