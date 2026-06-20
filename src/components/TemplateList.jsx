
export default function TemplateList() {

const templates = []

  return (
    <div className="max-w-7xl mx-10 px-9 py-7 bg-slate-300 min-h-screen">
      <div className="text-font-serif max-w-7xl mx-auto px-4 py-3 bg-warm-sand  p-4 rounded-2">
           <h2 className="text-red-300 text-2xl font-serif text-center font-stretch-ulgittra-condensed">My Personal Wishes ({wishes.length})</h2>

   
    <p>Your wishList is empty. Choose a model below </p>
 </div>
    
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {templates && templates.map(item => (
              <WishCard
                key={item.id}
                title={item.title}
                description={item.description}
                image={item.image}
                category={item.category}
                Button={
                  <Button onClick={() => wishes(item)}>➕ Add to my list</Button>
                }
              />
            ))}
          </div>
        </div>
  )
}
