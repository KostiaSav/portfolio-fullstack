import browserSync from 'browser-sync';
import fileInclude from "gulp-file-include";
import typograf from "gulp-typograf";
import { site } from "../config/site.js";

export const htmlInclude = () => {
  return app.gulp.src([`${app.paths.base.src}/*.html`])
    .pipe(fileInclude({
      prefix: '@',
      basepath: '@file',
      maxRecursion: 100,
      context: site,
    }))
    .pipe(typograf({
      locale: ['en-US']
    }))
    .pipe(app.gulp.dest(app.paths.base.build))
    .pipe(browserSync.stream());
}
