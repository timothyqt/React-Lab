import MarkdownPost from '../../../components/markdownPost';
import firstCatchContent from '../../../posts/first-catch.md?raw';

function FirstCatch() {
  return (
    <div>
      <MarkdownPost content={firstCatchContent} />
    </div>
  );
}

export default FirstCatch;