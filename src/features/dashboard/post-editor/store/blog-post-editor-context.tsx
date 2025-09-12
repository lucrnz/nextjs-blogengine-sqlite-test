/*
import type { BlogPostForEditor } from '../types';
import { ActionDispatch, createContext, ReactNode, use, useContext, useReducer } from 'react';

type DispatchFn = ActionDispatch<[action: Action]>;

type State = {
  editingPost: BlogPostForEditor;
  dispatch: DispatchFn;
};

const INITIAL_STATE: State = {
  dispatch: () => {},
  editingPost: {
    content: '',
    title: '',
  },
};

type Action =
  | {
      type: 'SET_TITLE';
      payload: Pick<BlogPostForEditor, 'title'>;
    }
  | {
      type: 'SET_CONTENT';
      payload: Pick<BlogPostForEditor, 'content'>;
    }
  | {
      type: 'SET_ID';
      payload: Pick<BlogPostForEditor, 'id'>;
    };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_TITLE':
      const { title } = action.payload;
      return {
        ...state,
        editingPost: {
          ...state.editingPost,
          title,
        },
      };
    case 'SET_CONTENT':
      const { content } = action.payload;
      return {
        ...state,
        editingPost: {
          ...state.editingPost,
          content,
        },
      };
    case 'SET_ID':
      const { id } = action.payload;
      return {
        ...state,
        editingPost: {
          ...state.editingPost,
          id,
        },
      };
    default:
      return state;
  }
}

const Context = createContext<State>(INITIAL_STATE);

export function BlogPostEditorContextProvider({
  children,
  editingPostPromise,
}: {
  children: ReactNode;
  editingPostPromise?: Promise<BlogPostForEditor>;
}) {
  const initialState: State = editingPostPromise
    ? {
        ...INITIAL_STATE,
        editingPost: use(editingPostPromise),
      }
    : INITIAL_STATE;
  const [state, dispatch] = useReducer(reducer, initialState);

  return <Context.Provider value={{ ...state, dispatch }}>{children}</Context.Provider>;
}

export const useBlogPostEditorContext = () => useContext(Context);
*/
