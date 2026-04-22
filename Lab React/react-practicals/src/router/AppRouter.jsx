import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Dashboard from '../pages/Dashboard'
import Practical1Setup from '../pages/Practical1_Setup'
import Practical2FirstApp from '../pages/Practical2_FirstApp'
import Practical3Calculator from '../pages/Practical3_Calculator'
import Practical4LoginRegister from '../pages/Practical4_LoginRegister'
import Practical5FunctionClass from '../pages/Practical5_FunctionClass'
import Practical6ParentChild from '../pages/Practical6_ParentChild'
import Practical7StateLifecycle from '../pages/Practical7_StateLifecycle'
import Practical8ListsKeys from '../pages/Practical8_ListsKeys'
import Practical9Events from '../pages/Practical9_Events'
import Practical10Composition from '../pages/Practical10_Composition'
import Practical11Forms from '../pages/Practical11_Forms'
import Practical12ConditionalRendering from '../pages/Practical12_ConditionalRendering'
import Practical13UseStateHook from '../pages/Practical13_UseStateHook'
import Practical14CustomHooks from '../pages/Practical14_CustomHooks'
import Practical15Deployment from '../pages/Practical15_Deployment'
import Practical16GroceryApp from '../pages/Practical16_GroceryApp'
import Practical17TodoApp from '../pages/Practical17_TodoApp'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="practical/1" element={<Practical1Setup />} />
        <Route path="practical/2" element={<Practical2FirstApp />} />
        <Route path="practical/3" element={<Practical3Calculator />} />
        <Route path="practical/4" element={<Practical4LoginRegister />} />
        <Route path="practical/5" element={<Practical5FunctionClass />} />
        <Route path="practical/6" element={<Practical6ParentChild />} />
        <Route path="practical/7" element={<Practical7StateLifecycle />} />
        <Route path="practical/8" element={<Practical8ListsKeys />} />
        <Route path="practical/9" element={<Practical9Events />} />
        <Route path="practical/10" element={<Practical10Composition />} />
        <Route path="practical/11" element={<Practical11Forms />} />
        <Route path="practical/12" element={<Practical12ConditionalRendering />} />
        <Route path="practical/13" element={<Practical13UseStateHook />} />
        <Route path="practical/14" element={<Practical14CustomHooks />} />
        <Route path="practical/15" element={<Practical15Deployment />} />
        <Route path="practical/16" element={<Practical16GroceryApp />} />
        <Route path="practical/17" element={<Practical17TodoApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
