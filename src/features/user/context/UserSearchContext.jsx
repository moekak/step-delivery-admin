import { createContext, useContext, useState } from "react";
import { useUserContext } from "./UserContext";

export const UserSearchContext = createContext()

export const useUserSearchContext = () =>{
      const context = useContext(UserSearchContext);
      if (context === undefined) {
            throw new Error('UserSearchContext must be used within an UserSearchProvider');
      }
      return context;
}

export const UserSearchProvider =({children}) =>{

      const [searchQuery, setSearchQuery] = useState('');
      const [showFilters, setShowFilters] = useState(false);
      const [sortBy, setSortBy] = useState('created');
      const [selectedTags, setSelectedTags] = useState([]);
      const [dateRange, setDateRange] = useState('all');
      const [activityStatus, setActivityStatus] = useState('all');
      const [adCode, setAdcode] = useState('all');
      const {setUsers, originalUsers} = useUserContext()
      const [resultsCount, setResultsCount] = useState(0)
      
      const oneDayInMs = 24 * 60 * 60 * 1000; //     1日のミリ秒
      const oneWeekInMs = 7 * 24 * 60 * 60 * 1000; // 1週間のミリ秒
      const oneMonthInMs = 30 * 24 * 60 * 60 * 1000; // 1ヶ月のミリ秒(約30日)
      const threeMonthsInMs = 3 * oneMonthInMs;       // 3か月のミリ秒(約90日分)
      const oneYearInMs = 365 * 24 * 60 * 60 * 1000;    // 1年のミリ秒(約365日分)


      const filterUser = () => {
            let filtered = [...originalUsers];

            // 名前でフィルター
            if (searchQuery !== "") {
                  filtered = filtered.filter(user =>
                        user.line_name.toLowerCase().includes(searchQuery.toLowerCase())
                  );
            }

            // タグでフィルター
            if (selectedTags.length > 0) {
                  filtered = filtered.filter(user =>
                        user.tag_users.some(tag => selectedTags.includes(tag.tag_id))
                  );
            }

            // 広告コードでフィルター
            if(adCode !== "all"){
                  console.log(filtered);
                  filtered = filtered.filter(user => user.chat_user_details?.ad_code?.toLowerCase() == adCode.toLowerCase());
            }

            // アクティブ状況でフィルター
            if(activityStatus !== "all"){

                  filtered = filtered.filter((user) => {
                        // last_accessed_atがnullまたは存在しない場合の処理
                        if (!user.chat_user_details || user.chat_user_details.last_accessed_at == null) {
                              // これらのユーザーは「長期間非アクティブ」として扱う
                              return activityStatus === "inactive_long";
                        }

                        const lastAccess = new Date(user.chat_user_details.last_accessed_at);
                        const timeDiff = Date.now() - lastAccess.getTime();
                        const isWithinOneWeek = timeDiff <= oneWeekInMs;
                        const isWithinOneMonth = timeDiff <= oneMonthInMs;

                        if (activityStatus === "active") return isWithinOneWeek;
                        if (activityStatus === "inactive_week") return !isWithinOneWeek && isWithinOneMonth;
                        if (activityStatus === "inactive_month") return !isWithinOneMonth;
                        if (activityStatus === "inactive_long") return !isWithinOneMonth;
                        
                        return true;
                  });
            
            }

            // 登録期間でフィルター
            if(dateRange !== "all"){
                  filtered = filtered.filter((user)=>{
                        const createdAt = new Date(user.created_at);
                        const isWithinToday = Date.now() - createdAt.getTime()  <= oneDayInMs
                        const isWithinOneWeek = Date.now() - createdAt.getTime() <= oneWeekInMs;
                        const isWithinOneMonth = Date.now() - createdAt.getTime() <= oneMonthInMs;
                        const isWithinThreeMonths = Date.now() - createdAt.getTime() <= threeMonthsInMs;
                        const isWithinOneYear = Date.now() - createdAt.getTime() <= oneYearInMs;

                        if (dateRange === "today") return isWithinToday;
                        if (dateRange === "week") return isWithinOneWeek;
                        if (dateRange === "month") return isWithinOneMonth;
                        if (dateRange === "3months") return isWithinThreeMonths;
                        if (dateRange === "year") return isWithinOneYear;
                        
                        return true;
                        
                  })
            }

            // 最新アクセス順番でソート
            if(sortBy === "lastActive"){
                  filtered = filtered.sort((a, b)=> new Date(b.chat_user_details?.last_accessed_at || 0) - new Date(a.chat_user_details?.last_accessed_at || 0))
            }

            // アクセス数でソート
            if(sortBy === "access"){
                  filtered = filtered.sort((a, b)=> new Date(b.chat_user_details?.access_count || 0) - new Date(a.chat_user_details?.access_count || 0))
            }

            // 登録日でソート
            if(sortBy === "created"){
                  filtered = filtered.sort((a, b)=>new Date(b.created_at) - new Date(a.created_at))
            }

            // 名前順でソート
            if(sortBy === "name"){
                  filtered = filtered.sort((a, b) => a.line_name.localeCompare(b.line_name))
            }

            // タグの個数でソート
            if(sortBy === "tags"){
                  filtered = filtered.sort((a, b) => b.tag_users.length - a.tag_users.length)
            }

            setResultsCount(filtered.length)
            setUsers(filtered);
      };


      const clearAllFilters = () => {
            setSearchQuery('');
            setSelectedTags([]);
            setDateRange('all');
            setActivityStatus('all');
            setSortBy('created');
            setShowFilters(false)
            setAdcode("all")
      };


      const value = {
            resultsCount,clearAllFilters, searchQuery, setSearchQuery, showFilters, setShowFilters,sortBy,setSortBy, selectedTags,setSelectedTags,dateRange,setDateRange,activityStatus,setActivityStatus,adCode, setAdcode, filterUser
      }
      
      return (
            <UserSearchContext.Provider value={value}>
                  {children}
            </UserSearchContext.Provider>
      )
}