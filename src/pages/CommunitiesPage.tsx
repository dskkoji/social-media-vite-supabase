import { CommunityList } from '../components/CommunityList'

export const CommunitiesPage = () => {
  return (
    <div className="pt-20">
      <h2 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-6">Communities</h2>
      <CommunityList />
    </div>
  )
}