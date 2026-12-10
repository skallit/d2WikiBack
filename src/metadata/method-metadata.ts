import { MetaDataBase } from './base-metadata';
import { MetaData, ResponseData } from './global-type';

export function createDataWithMetaData<T>(
  data: T,
  metadata: MetaData,
  totalDoc: number,
): ResponseData<T> {
  const itemCount: number = totalDoc;

  const pages: number = Math.ceil(itemCount / metadata.pageSize);

  if (Array.isArray(data)) {
    metadata = {
      ...metadata,
      pageSize: data.length,
    };
  }

  const dataWithMetada = {
    metaData: {
      ...metadata,
      itemCount: totalDoc,
      pages: pages,
    },
    data: data,
  };
  return dataWithMetada;
}

export function HandleMetaDataPage(page: number, pageSize?: number): MetaData {
  return {
    ...MetaDataBase,
    currentPage: Number(page) > 0 ? Number(page) : 1,
    pageSize: pageSize ? pageSize : MetaDataBase.pageSize,
  };
}