import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "headlineSub": z.string(),
        "body": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string(),
        "stats": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "unit": z.string(),
          "label": z.string()
        }))
      }),
      "partners": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string()
      }),
      "integration": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "ctaLabel": z.string()
      }),
      "capabilities": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "authority": z.object({
        "headline": z.string(),
        "body": z.string(),
        "cta": z.string()
      }),
      "sectors": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "description": z.string()
        }))
      })
    }),
    technology: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string()
      }),
      "architecture": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "layers": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "name": z.string(),
          "subtitle": z.string(),
          "description": z.string(),
          "specs": z.array(z.object({
            "id": z.string(),
            "label": z.string(),
            "value": z.string()
          }))
        }))
      }),
      "supervision": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "contrast": z.string(),
        "faultTypes": z.array(z.object({
          "id": z.string(),
          "code": z.string(),
          "label": z.string(),
          "description": z.string()
        })),
        "comparisonRows": z.array(z.object({
          "id": z.string(),
          "feature": z.string(),
          "conventional": z.string(),
          "wavmerlaud": z.string()
        }))
      }),
      "compliance": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "standards": z.array(z.object({
          "id": z.string(),
          "code": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "capabilities": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "value": z.string(),
          "unit": z.string(),
          "description": z.string()
        }))
      }),
      "integration": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "categories": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "color": z.string(),
          "systems": z.array(z.object({
            "id": z.string(),
            "name": z.string(),
            "detail": z.string()
          }))
        }))
      }),
      "resilience": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "points": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        })),
        "note": z.string()
      }),
      "cta": z.object({
        "headline": z.string(),
        "body": z.string(),
        "primary": z.string()
      })
    }),
    solutions: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string()
      }),
      "sectors": z.array(z.object({
        "id": z.string(),
        "slug": z.string(),
        "number": z.string(),
        "name": z.string(),
        "tagline": z.string(),
        "description": z.string(),
        "challenge": z.string(),
        "outcomes": z.array(z.object({
          "id": z.string(),
          "stat": z.string(),
          "label": z.string()
        })),
        "features": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "body": z.string()
        })),
        "imageSlot": z.string()
      })),
      "cta": z.object({
        "headline": z.string(),
        "body": z.string(),
        "primary": z.string()
      })
    }),
    about: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string()
      }),
      "experience": z.object({
        "stat": z.string(),
        "unit": z.string(),
        "label": z.string(),
        "context": z.string()
      }),
      "partners": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "accentColor": z.string(),
        "founded": z.string(),
        "tagline": z.string(),
        "description": z.string(),
        "strengths": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "body": z.string()
        }))
      })),
      "timeline": z.array(z.object({
        "id": z.string(),
        "year": z.string(),
        "event": z.string(),
        "detail": z.string()
      })),
      "values": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "title": z.string(),
        "body": z.string()
      })),
      "cta": z.object({
        "headline": z.string(),
        "body": z.string(),
        "primary": z.string(),
        "secondary": z.string()
      })
    }),
    contact: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string()
      }),
      "form": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "submitLabel": z.string(),
        "submitNote": z.string(),
        "successHeading": z.string(),
        "successBody": z.string()
      }),
      "contact": z.object({
        "heading": z.string(),
        "email": z.string(),
        "phone": z.string(),
        "address": z.string()
      }),
      "reasons": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string()
      })),
      "lightOffer": z.object({
        "heading": z.string(),
        "body": z.string(),
        "cta": z.string()
      })
    }),
    blog_page: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "emptyState": z.string(),
      "filterLabel": z.string(),
      "tagsLabel": z.string()
    }),
    technology_faq: z.object({
      "heading": z.string(),
      "eyebrow": z.string(),
      "intro": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "question": z.string(),
        "answer": z.string()
      }))
    }),
    wavmerlaud_fact: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "intro": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "body": z.string()
      }),
      "what_it_is": z.object({
        "heading": z.string(),
        "body": z.string()
      }),
      "certifications": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "standard": z.string(),
          "scope": z.string(),
          "notes": z.string()
        }))
      }),
      "technical": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        }))
      }),
      "deployments": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "description": z.string()
        }))
      }),
      "sectors": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "description": z.string()
        }))
      }),
      "company": z.object({
        "heading": z.string(),
        "body": z.string()
      }),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "link": z.string()
      })
    }),
    news: z.object({
      "CHECKPOINTS": z.array(z.object({
        "num": z.string(),
        "label": z.string(),
        "detail": z.string(),
        "id": z.string()
      }))
    })
  },
  data: {
    blog: z.array(z.object({
      id: z.string(),
      slug: z.string().min(1),
      title: z.string(),
      excerpt: z.string(),
      content: z.string(),
      author: z.string().optional(),
      publishedAt: z.string(),
      updatedAt: z.string().optional(),
      category: z.string().optional(),
      tags: z.array(z.string()).optional(),
      featuredImage: z.string().optional(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
      published: z.boolean(),
      status: z.enum(['published', 'scheduled', 'draft']).optional()
    })).superRefine((posts, ctx) => {
      const seen = new Set<string>();
      posts.forEach((p, i) => {
        if (seen.has(p.slug)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `duplicate blog slug "${p.slug}"`,
            path: [i, 'slug']
          });
        }
        seen.add(p.slug);
      });
    })
  }
};
export type Schemas = typeof schemas;