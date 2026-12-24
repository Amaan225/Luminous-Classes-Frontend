# Admin console

The admin console lives at `/admin` and is the only way to add learner material. It needs the console passcode; the session it opens holds a bearer token in memory, so a page reload signs you out.

## Adding a PDF note

Fill the title, description, learning stage, subject and class/exam targeting, attach the PDF, then press **Save draft**. The note is created unpublished; publish it from the Library list once you have reviewed it.

**The note form ignores a scripted submit.** If you drive the page from a script or a browser automation tool and call `form.requestSubmit()` or dispatch a `submit` event, nothing happens: no request goes out, no error appears, and the console looks like it accepted the note. The form's file field is controlled by React state, so a file set programmatically does not always reach the handler. Press the **Save draft** button itself, or dispatch a real click on it, and check that the note appears in the Library before moving on. This has cost an hour of debugging more than once.

## Editing a note

**Edit details** saves the metadata and returns the note to draft. Publish it again afterwards, or it disappears from the Learn library.

To change the PDF itself there is no in-place replace: upload the new file as a new note and delete the old one. The note id changes, so the public Learn pages need a rebuild (push to `main`; the pages are built from the published catalogue).

## Deleting

Only drafts can be deleted. Unpublish first, then delete.

## After any change

The exam pages under `/learn/<exam>` are a build-time snapshot of the published catalogue. A new note or test appears on the API and the hub immediately, but on its exam page only after a frontend rebuild.
