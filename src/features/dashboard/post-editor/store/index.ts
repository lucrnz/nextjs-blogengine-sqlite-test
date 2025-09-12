import type { BlogPostForEditor } from '../types';
import { create as createStore } from 'zustand';
import { immer as immerMiddleware } from 'zustand/middleware/immer';

type State = {
  editingPost: BlogPostForEditor;
};

type Actions = {
  setAllValues: (values: BlogPostForEditor) => void;
  setTitle: (newValue: string) => void;
  setContent: (newValue: string) => void;
};

export const useBlogPostEditorState = createStore<State & Actions>()(
  immerMiddleware((set) => ({
    editingPost: {
      content: '',
      title: '',
    },
    setAllValues: (values: BlogPostForEditor) =>
      set((state) => {
        state.editingPost = values;
      }),
    setContent: (newValue: string) =>
      set((state) => {
        state.editingPost.content = newValue;
      }),
    setTitle: (newValue: string) =>
      set((state) => {
        state.editingPost.title = newValue;
      }),
  })),
);
