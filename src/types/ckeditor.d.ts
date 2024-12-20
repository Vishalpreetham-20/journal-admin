// types/ckeditor.d.ts
declare module '@ckeditor/ckeditor5-build-classic' {
  const ClassicEditor: any;
  export = ClassicEditor;
}

declare module '@ckeditor/ckeditor5-core' {
  export interface PluginInterface {
    [key: string]: any;
  }
}



declare module '@ckeditor/ckeditor5-react' {
  import { Editor } from '@ckeditor/ckeditor5-core';
  import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

  export interface CKEditorProps {
    editor: typeof ClassicEditor | any;
    data?: string;
    config?: Record<string, any>;
    onInit?: (editor: Editor) => void;
    onChange?: (event: Event, editor: Editor) => void;
    onBlur?: (event: Event, editor: Editor) => void;
    onFocus?: (event: Event, editor: Editor) => void;
  }

  export const CKEditor: React.ComponentType<CKEditorProps>;
  export default CKEditor;
}
