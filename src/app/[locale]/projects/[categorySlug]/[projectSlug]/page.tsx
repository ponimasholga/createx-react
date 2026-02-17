import React from 'react';

import Image from 'next/image';

import { Slider } from '@/components/ui/kit/Slider/Slider';
import { Description } from '@/components/features/page/project/Description/Description';
import { getProjectBySlug } from '@/api/projects/getProjectBySlug';

import { styles } from './page.styles';

type ProjectDetailPagePageProps = {
  params: Promise<{
    locale: string;
    categorySlug: string;
    projectSlug: string;
  }>;
};

export default async function ProjectDetailPagePage({ params }: ProjectDetailPagePageProps) {
  const { locale, categorySlug, projectSlug } = await params;

  const projectDetail = await getProjectBySlug(projectSlug, locale);

  const slots = styles();

  if (!projectDetail) {
    return (
      <main>
        <div className="container pt-38 mb-15">
          <h1 className="heading-1">Проект не найден</h1>
        </div>
      </main>
    );
  }
  return (
    <main className={slots.base()}>
      <div className={slots.page()}>
        <h1 className="heading-1">{projectDetail.title}</h1>

        <div className={slots.body()}>
          {projectDetail && (
            <Slider
              images={projectDetail.gallery}
              thumb={false}
              lineArrow={true}
            />
          )}
          <div className={slots.сharacteristics()}>
            <h2 className={slots.сharacteristicsTitle()}>Основные параметры</h2>
            <div className={slots.сharacteristicsList()}>
              {projectDetail.attributes.map((attribute) => (
                <div key={attribute.id} className={slots.сharacteristicsItem()}>
                  <span className={slots.сharacteristicsName()}><span className={slots.сharacteristicsBack()}>{attribute.name}</span></span>
                  <span className={slots.сharacteristicsValue()}>
                    <span className={slots.сharacteristicsBack()}>
                      {attribute.value}
                      {attribute.unit && (
                        <span className={slots.сharacteristicsUnit()} dangerouslySetInnerHTML={{ __html: attribute.unit }} />
                      )}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={slots.description()}>
          <Description
            description={projectDetail.description}
          />
        </div>
        
        <div className={slots.layout()}>
          <h2 className={slots.layoutTitle()}>Планировки</h2>
          <div className={slots.layoutWrap()}>
            {projectDetail.layouts.map((layout) => (
              <div key={layout.id} className={slots.layoutItem()}>
                <div className={slots.layoutItemLabel()}>{layout.label}</div>
                <Image
                  src={layout.image.url}
                  alt={layout.label}
                  width={600}
                  height={600}
                />
              </div>
            ))}
          </div>
        </div>      
        
      </div>
    </main>
  );
}
