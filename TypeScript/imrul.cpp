/*
 * -----------------------------------------
 * Author : Kartik Das
 * -----------------------------------------
 */

#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

#define Fast                        \
    ios_base::sync_with_stdio(false); \
    cin.tie(nullptr);                 \
    cout.tie(nullptr);

void solve() {
  ll n;
  cin>>n;
  ll mod=998244353;
  vector<char>a(n);
  for(ll i=0;i<n;i++){
    cin>>a[i];
  }
  ll ind=-1,cal=-1;
  for(ll i=2;i<n;i+=2){
    if(a[i]==a[i-2]&&a[i]!='?'){cout<<0<<endl;return;}
    if(a[i]!='?'){ind=i;cal=i;}
    if(a[i-2]!='?'){ind=i;cal=i;}
  }
  if(ind!=-1){
   // cout<<ind<<endl;
    for(ll i=ind+2;i<n;i+=2){
    if(a[i]=='?')a[i]=(a[i-2]=='0')?'1':'0';
    if(a[i]==a[i-2]){cout<<0<<endl;return;} 
  }
  for(ll i=ind-2;i>=0;i-=2){
    if(a[i]=='?')a[i]=(a[i+2]=='0')?'1':'0';
    if(a[i]==a[i+2]){cout<<0<<endl;return;} 
  }
  }
  ind=-1;cal=-1;
   for(ll i=3;i<n;i+=2){
    if(a[i]==a[i-2]&&a[i]!='?'){cout<<0<<endl;return;}
    if(a[i]!='?'){ind=i;cal=i;}
  }
 if(ind!=-1){
   // cout<<ind<<endl;
    for(ll i=ind+2;i<n;i+=2){
    if(a[i]=='?')a[i]=(a[i-2]=='0')?'1':'0';
    if(a[i]==a[i-2]){cout<<0<<endl;return;} 
  }
  for(ll i=ind-2;i>=0;i-=2){
    if(a[i]=='?')a[i]=(a[i+2]=='0')?'1':'0';
    if(a[i]==a[i+2]){cout<<0<<endl;return;} 
  }
  }
  ll ans=1;
  for(ll i=1;i<n;i+=2){
    if(a[i]=='?')ans=2;
    else {ans=1;break;}
  }
  ll cns=1;
  for(ll i=0;i<n;i+=2){
    if(a[i]=='?')cns=2;
    else {cns=1;break;}
  }
  ans=((ans%mod)*(cns%mod))%mod;
  cout<<ans<<endl;
}

int main() {

    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t;

    while (t--) {
        solve();
    }

    return 0;
}