'use client';

import type { BlogPost } from '@/shared/types';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString();
}

const actionTemplate = (_rowData: unknown) => {
  return (
    <div className="flex gap-2">
      <Button
        label="Edit"
        size="small"
        outlined
        onClick={() => {
          /* TODO: Implement edit */
        }}
      />
      <Button
        label="Delete"
        size="small"
        severity="danger"
        outlined
        onClick={() => {
          /* TODO: Implement delete */
        }}
      />
    </div>
  );
};

export function BlogTable({ posts }: { posts: BlogPost[] }) {
  return (
    <DataTable
      value={posts}
      paginator
      rows={10}
      emptyMessage="No posts yet. Create your first post!"
    >
      <Column field="title" header="Title" sortable />
      <Column field="slug" header="Slug" sortable />
      <Column
        field="createdAt"
        header="Created"
        body={(rowData) => formatDate(rowData.createdAt)}
        sortable
      />
      <Column
        field="modifiedAt"
        header="Modified"
        body={(rowData) => formatDate(rowData.modifiedAt)}
        sortable
      />
      <Column header="Actions" body={actionTemplate} style={{ width: '200px' }} />
    </DataTable>
  );
}
