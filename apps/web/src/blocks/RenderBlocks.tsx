import React from 'react'

import { BannerBlock } from '@/blocks/Banner/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import type { Page } from '@/payload-types'

const COMPONENTES = {
  banner: BannerBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
}

export function RenderBlocks({ blocks }: { blocks: Page['layout'] }) {
  return blocks?.map((block, i) => {
    const Bloque = COMPONENTES[block.blockType] as React.FC<typeof block>
    return Bloque ? (
      <div className="my-12" key={block.id ?? i}>
        <Bloque {...block} />
      </div>
    ) : null
  })
}
