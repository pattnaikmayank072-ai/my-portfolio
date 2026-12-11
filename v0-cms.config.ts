import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        location: z.string(),
        introduction: fields.textarea(),
        about: fields.textarea(),
        github: fields.url(),
        linkedin: fields.url().optional(),
        education: z.array(z.object({ school: z.string(), degree: z.string() })).default([]),
        certifications: z.array(z.object({ title: z.string(), issuer: z.string(), url: fields.url() })).default([]),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        category: z.string(),
        description: fields.textarea(),
        tags: z.array(z.string()),
        github: fields.url(),
        demo: fields.url().optional(),
        order: z.number(),
        visual: z.enum(['healthcare', 'churn', 'chat']),
      }),
    }),
  },
})
