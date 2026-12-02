import { type SchemaTypeDefinition } from 'sanity'

import { articleType } from './articleType'
import { authorType } from './authorType'
import { issueType } from './issueType'
import { seriesType } from './seriesType'
import { topicType } from './topicType'
import { breakingNewsType } from './breakingnewsType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    articleType,
    authorType,
    topicType,
    seriesType,
    issueType,
    breakingNewsType,
  ],
}