import { useEffect, useRef, useState } from 'react';
import { fetchPosts, Post } from './services/api';

type PostCardProps = {
  title: string;
  text: string;
  author: number;
};

const SCROLL_THRESHOLD = 10; // px

function PostCard({ title, text, author }: PostCardProps) {
  return (
    <article className="post scroll">
      <h2>{title}</h2>
      <p>{text}</p>
      <footer>
        <span>{author}</span>
      </footer>
    </article>
  );
}

const PostList = () => {
  const [data, setData] = useState<Post[]>([] as Post[]);
  const [pageNum, setPageNum] = useState(1);
  const isLoadingRef = useRef(true); // Use ref to track scrolling state

  const fetchCurrentPost = async (num: number) => {
    try {
      const result = await fetchPosts(num);
      setData((prevData) => prevData.concat(result));
    } catch (e: unknown) {
      console.log('error while fetching ==>', (e as Error).message);
    } finally {
      isLoadingRef.current = false; // Reset scrolling state
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {

    const { scrollHeight, offsetHeight, clientHeight, scrollTop } = e.currentTarget;
    console.log({ offsetHeight, scrollHeight, clientHeight, scrollTop });
    const totalHeight = clientHeight + scrollTop;
    const remaining = scrollHeight - totalHeight;

    console.log({totalHeight}, {remaining}, 'font-size:1rem;color:green');

    if (remaining <= SCROLL_THRESHOLD && !isLoadingRef.current) {
      isLoadingRef.current = true; // Prevent multiple triggers
      setPageNum((pn) => pn + 1);
    }
  };

  useEffect(() => {
    fetchCurrentPost(pageNum);
  }, [pageNum]); // Fetch posts when pageNum changes

  return (
    <div id="posts" className="post-list"  onScroll={handleScroll}>
      {data.map((d, i) => (
        <PostCard key={i} title={d.title} text={d.body} author={d.userId} />
      ))}
    </div>
  );
};

export { PostList };