export type MetaData = {
    apiVersion: number;
    creationDate: string;
    itemCount: number;
    pageSize: number;
    pages: number;
    currentPage: number;
};

export type ResponseData<T> = {
    metaData: MetaData;
    data: T;
};