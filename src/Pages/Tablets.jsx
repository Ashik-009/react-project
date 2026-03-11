import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

 const Tablets = () => (
    
    <Tabs className="m-auto mt-50 bg-amber-400">
        <TabList className='flex justify-between items-center'>
            <Tab>Jeans</Tab>
            <Tab>T-Shirt</Tab>
            <Tab>Polo</Tab>
            <Tab>Casual</Tab>
            <Tab>Formal</Tab>
        </TabList>

        <TabPanel>
            <h2>Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans Jeans</h2>
        </TabPanel>

        <TabPanel>
            <h2>T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt T-Shirt</h2>
        </TabPanel>

        <TabPanel>
            <h2>Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo Polo PoloPolo Polo Polo Polo Polo Polo Polo Polo Polo Polo</h2>
         </TabPanel>

          
        <TabPanel>
            <h2>Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual Casual</h2>
         </TabPanel>

          <TabPanel>
            <h2>Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal Formal</h2>
        </TabPanel>
  </Tabs>
);
export default Tablets;