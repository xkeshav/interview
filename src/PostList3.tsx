import { useEffect, useRef, useState } from 'react';
import { fetchPosts, Post } from './services/api';

type PostCardProps = {
  title: string;
  text: string;
  author: number;
};

const MIN_HEIGHT = 200;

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

const PostList3 = () => {
  const [data, setData] = useState<Post[]>([] as Post[]);
  const [pageNum, setPageNum] = useState(1);
  const isLoadingRef = useRef(false); // Use ref to track loading state
  const scrollerRef = useRef<HTMLDivElement | null>(null); // Use ref to track scrolling state
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchCurrentPost = async () => {
      if(isLoadingRef.current) return; // Prevent multiple simultaneous fetches
      isLoadingRef.current = true; // Set loading state
      try {
        const result = await fetchPosts(pageNum);
        console.log({ result });
        setData((prevData) => [...prevData, ...result]); // Append new posts to existing <data value=""></data>
      } catch (e: unknown) {
        console.log('error while fetching ==>', (e as Error).message);
      } finally {
        console.log('inside finally');
        isLoadingRef.current = false; 
      }
    };
    fetchCurrentPost();
  }, [pageNum]);


  useEffect(() => {
    const scrollerElement = scrollerRef.current;
    const containerElement = containerRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
      const target = entries[0];
        if (target.isIntersecting && !isLoadingRef.current) {
          console.log('loading more posts...');
          setPageNum((p) => p + 1);
        }
    }, {
      root: containerElement,
      rootMargin: '20%',
      threshold: 0,
    });

    if (scrollerElement) {
      observer.observe(scrollerElement);
    }

    return () => {
      if (scrollerElement) {
        observer.unobserve(scrollerElement);
      }
    };  
  }, []);

  // Fetch posts when pageNum changes

  return (
    <div id="posts" className="post-list" ref={containerRef}>
      {data.map((d, i) => (
        <PostCard key={i} title={d.title} text={d.body} author={d.userId} />
      ))}
      <div ref={scrollerRef}></div>
    </div>
  );
};

export { PostList3 };