import type { NextPage } from 'next';
import Head from 'next/head';
import NothingHeader from '../components/NothingHeader';
import NothingFooter from '../components/NothingFooter';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Nothing</title>
      </Head>
      <NothingHeader />
      <main className="container mx-auto p-4 pt-6 md:p-6 lg:px-48 xl:px-80">
        <h1 className="text-3xl font-bold mb-4">Nothing</h1>
        <p className="text-lg">This is a page about nothing.</p>
      </main>
      <NothingFooter />
    </>
  );
};

export default Home;