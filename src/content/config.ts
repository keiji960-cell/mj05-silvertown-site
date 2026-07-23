import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    category: z.string(),
  }),
});

const pricingTier = z.object({
  label: z.string(), // 예: "51㎡ 1인"
  deposit: z.string().nullable(), // 원 단위 표기 문자열 (범위 표기 등 다양해 문자열로 관리)
  monthlyFee: z.string().nullable(),
  note: z.string().optional(),
});

const facilities = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    region: z.string(), // 시도
    address: z.string(),
    totalUnits: z.number().nullable(), // 세대수, 확인 안 되면 null
    operationType: z.string(), // 임대형/분양형/전환형 등, 확인된 표현 그대로
    priceTier: z.enum(['고가형', '중가형', '저가형', '미분류']),
    priceStatus: z.enum(['공식출처확인', '언론보도교차검증', '비공개']),
    pricingTiers: z.array(pricingTier),
    officialUrl: z.string().nullable(),
    source: z.object({
      name: z.string(),
      url: z.string(),
      asOfDate: z.string(),
    }),
  }),
});

export const collections = { posts, facilities };
